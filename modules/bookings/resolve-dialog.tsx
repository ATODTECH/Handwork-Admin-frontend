"use client"

import { useState } from "react"
import { BadgeCheck, Undo2 } from "lucide-react"
import ChoiceCardGroup, { type ChoiceOption } from "@/components/form/choice-card-group"
import SubmitButton from "@/components/form/submit-button"
import TextareaField from "@/components/form/textarea-field"
import AdvanceAcknowledgement from "@/components/shared/advance-acknowledgement"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useResolveBooking } from "@/hooks/admin/use-bookings"
import { artisanEarnings } from "@/lib/bookings"
import { formatNairaAmount } from "@/lib/format"
import type { BookingForStaff, ResolveBooking } from "@/types/admin/bookings"
import { bookingAmount } from "./columns"

const MIN_NOTE = 10
const MAX_NOTE = 1000

interface ResolveDialogProps {
  booking: BookingForStaff | null
  onOpenChange: (open: boolean) => void
}

/** Settles a problem a customer reported: refund them (less any advance, unless it's taken back), or pay the artisan. Both sides get the note. */
const ResolveDialog = ({ booking, onOpenChange }: ResolveDialogProps) => {
  const [outcome, setOutcome] = useState<ResolveBooking["outcome"]>("refund")
  const [note, setNote] = useState("")
  const [recoverAdvance, setRecoverAdvance] = useState(false)
  const [touched, setTouched] = useState(false)
  const { mutate, isPending } = useResolveBooking()
  const error = note.trim().length < MIN_NOTE ? `Explain the decision (at least ${MIN_NOTE} characters).` : undefined
  const amount = booking ? bookingAmount(booking) : 0
  // Advances already paid to the artisan aren't refunded unless staff take them back from the artisan's wallet
  const paid = booking?.advance ? Number(booking.advance.paid) : amount
  const advanced = Number(booking?.advance?.released ?? 0)
  const refund = advanced && !recoverAdvance ? paid - advanced : paid
  // What the customer ticked before each advance was released: weigh it when deciding
  const acknowledged = (booking?.advance?.requests ?? []).filter(({ status, customer_acknowledged_at }) => status === "RELEASED" && customer_acknowledged_at)

  const options: ChoiceOption<ResolveBooking["outcome"]>[] = [
    {
      value: "refund",
      label: "Refund the customer",
      description: advanced
        ? `Paystack returns ${formatNairaAmount(refund)} to ${booking?.client.name ?? "them"}. The artisan already had ${formatNairaAmount(advanced)} as an advance and gets nothing more.`
        : `Paystack returns ${formatNairaAmount(paid)} to ${booking?.client.name ?? "them"}. The artisan gets nothing.`,
      icon: Undo2,
    },
    {
      value: "release",
      label: "Pay the artisan",
      description: advanced
        ? `${booking?.artisan?.name ?? "The artisan"} gets the rest of their ${formatNairaAmount(artisanEarnings(amount))}: ${formatNairaAmount(Math.max(artisanEarnings(amount) - advanced, 0))}, after the ${formatNairaAmount(advanced)} advance.`
        : `${booking?.artisan?.name ?? "The artisan"} gets ${formatNairaAmount(artisanEarnings(amount))} after our fee.`,
      icon: BadgeCheck,
    },
  ]

  const close = (open: boolean) => {
    if (open) return
    setOutcome("refund")
    setNote("")
    setRecoverAdvance(false)
    setTouched(false)
    onOpenChange(false)
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setTouched(true)
    if (error || !booking) return
    mutate({ id: booking.id, outcome, note: note.trim(), recoverAdvance: outcome === "refund" && recoverAdvance }, { onSuccess: () => close(false) })
  }

  return (
    <Dialog open={booking !== null} onOpenChange={close}>
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
          <DialogHeader>
            <DialogTitle>Settle the problem on #{booking?.id}</DialogTitle>
            <DialogDescription>Speak to both sides first. This can&apos;t be undone, and we send them both your note.</DialogDescription>
          </DialogHeader>

          {booking && (
            <p className="rounded-xl bg-secondary px-4 py-3 text-sm leading-relaxed text-hw-grey-700">
              <span className="font-medium text-hw-grey-900">{booking.client.name}:</span> {booking.dispute_reason}
            </p>
          )}

          {acknowledged.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="text-xs text-hw-grey-500">Before the advance was released</span>
              {acknowledged.map((request) => (
                <AdvanceAcknowledgement key={request.id} text={request.acknowledgement} at={request.customer_acknowledged_at} />
              ))}
            </div>
          )}

          <ChoiceCardGroup name="outcome" legend="Decision" options={options} value={outcome} onValueChange={setOutcome} disabled={isPending} />

          {outcome === "refund" && advanced > 0 && (
            <Field orientation="horizontal">
              <Checkbox id="recover-advance" checked={recoverAdvance} disabled={isPending} onCheckedChange={(value) => setRecoverAdvance(value === true)} />
              <FieldContent>
                <FieldLabel htmlFor="recover-advance" className="font-normal">
                  Take the {formatNairaAmount(advanced)} advance back from the artisan and refund it too
                </FieldLabel>
                <FieldDescription>Only works if it&apos;s still in their wallet balance.</FieldDescription>
              </FieldContent>
            </Field>
          )}

          <TextareaField
            name="resolution-note"
            label="Note to both sides"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            onBlur={() => setTouched(true)}
            error={error}
            touched={touched}
            maxLength={MAX_NOTE}
            placeholder="e.g. The artisan didn't come on the booked day, so we've refunded you in full."
            disabled={isPending}
          />

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => close(false)} disabled={isPending}>
              Cancel
            </Button>
            <SubmitButton pending={isPending} pendingText="Settling…" size="default">
              {outcome === "refund" ? "Refund customer" : "Pay artisan"}
            </SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default ResolveDialog
