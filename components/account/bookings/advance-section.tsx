"use client"

import { useState } from "react"
import { cn } from "cn"
import Link from "next/link"
import { BanknoteArrowUp, Check, Hourglass, TriangleAlert, X } from "lucide-react"
import FormField from "@/components/form/form-field"
import SubmitButton from "@/components/form/submit-button"
import TextareaField from "@/components/form/textarea-field"
import AdvanceAcknowledgement from "@/components/shared/advance-acknowledgement"
import AdvanceStatusBadge from "@/components/shared/advance-status-badge"
import { DetailRow, DetailSection } from "@/components/shared/details-part"
import ReasonDialog from "@/components/shared/reason-dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useApproveAdvance, useCancelAdvance, useDeclineAdvance, useRequestAdvance } from "@/hooks/account/use-advances"
import { ADVANCE_REASONS, openAdvance } from "@/lib/advances"
import { artisanEarnings, bookingPrice } from "@/lib/bookings"
import { formatActivityDate, formatNairaAmount } from "@/lib/format"
import { bookingChatKey, messagesRoute } from "@/lib/routes"
import type { AdvanceRequest } from "@/types/account/advances"
import type { Booking } from "@/types/account/dashboard"
import type { BookingViewer } from "./booking-status-badge"

const MIN_REASON = 10
const MAX_REASON = 1000

type DialogProps = { booking: Booking, open: boolean, onOpenChange: (open: boolean) => void }

const firstName = (name: string) => name.split(" ")[0] || name

/** The artisan asks for part of the payment upfront, up to what's left of half of what the customer paid */
const RequestAdvanceDialog = ({ booking, open, onOpenChange }: DialogProps) => {
  const available = Number(booking.advance?.available ?? 0)
  const [amount, setAmount] = useState("")
  const [reason, setReason] = useState("")
  const [touched, setTouched] = useState(false)
  const { mutate, isPending } = useRequestAdvance()
  const value = Number(amount)
  const amountError = !amount ? "Enter how much you need" : value > available ? `You can ask for up to ${formatNairaAmount(available)}` : undefined
  const reasonError = reason.trim().length < MIN_REASON ? `Say what it's for (at least ${MIN_REASON} characters).` : undefined

  const close = (next: boolean) => {
    if (next) return
    setAmount("")
    setReason("")
    setTouched(false)
    onOpenChange(false)
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setTouched(true)
    if (amountError || reasonError) return
    mutate({ bookingId: booking.id, amount: value, reason: reason.trim() }, { onSuccess: () => close(false) })
  }

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
          <DialogHeader>
            <DialogTitle>Ask for an advance</DialogTitle>
            <DialogDescription>
              Get part of the payment now, e.g. to buy materials. {firstName(booking.client)} confirms it&apos;s genuine, then our team
              releases it to you. It comes off what you&apos;re paid when the job is done.
            </DialogDescription>
          </DialogHeader>

          <FormField
            name={`advance-amount-${booking.id}`}
            label="Amount"
            startAddon={<span className="text-hw-grey-700">₦</span>}
            inputMode="numeric"
            autoComplete="off"
            value={amount}
            onChange={(event) => setAmount(event.target.value.replace(/\D/g, ""))}
            onBlur={() => setTouched(true)}
            error={amountError}
            touched={touched}
            disabled={isPending}
            description={!amountError && `Up to ${formatNairaAmount(available)} for this job (half of what the customer paid, less advances you've had).`}
          />

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              {ADVANCE_REASONS.map((quick) => (
                <Button key={quick} type="button" variant="outline" size="sm" className="h-auto py-1.5 text-left whitespace-normal" onClick={() => setReason(quick)}>
                  {quick}
                </Button>
              ))}
            </div>
            <TextareaField
              name={`advance-reason-${booking.id}`}
              label="What it's for"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              onBlur={() => setTouched(true)}
              error={reasonError}
              touched={touched}
              maxLength={MAX_REASON}
              placeholder="e.g. 2 bags of cement, 10 metres of PVC pipe and fittings"
              disabled={isPending}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => close(false)} disabled={isPending}>
              Cancel
            </Button>
            <SubmitButton pending={isPending} pendingText="Sending…" size="default">
              Send request
            </SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/**
 * The customer confirms the request is genuine; nothing is released without this. They tick that they've checked
 * with the artisan what it's for: the API stores the wording they agreed to, as evidence if the job goes wrong.
 */
const ApproveDialog = ({ booking, request, open, onOpenChange }: DialogProps & { request: AdvanceRequest }) => {
  const { mutate, isPending } = useApproveAdvance()
  const [checked, setChecked] = useState(false)
  const artisan = firstName(booking.artisan)
  const checkboxId = `advance-acknowledge-${request.id}`

  const close = (next: boolean) => {
    if (next) return
    setChecked(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Release {formatNairaAmount(request.amount)} to {artisan}?</DialogTitle>
          <DialogDescription>
            This comes out of the {formatNairaAmount(booking.advance?.paid ?? 0)} you paid. We hold the rest until you confirm the job
            is done.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-hw-grey-500">What {artisan} says it&apos;s for</span>
          <p className="rounded-xl bg-secondary px-4 py-3 text-sm leading-relaxed whitespace-pre-line text-hw-grey-900">{request.reason}</p>
        </div>

        <Alert variant="warning">
          <TriangleAlert />
          <AlertTitle className="line-clamp-none">Check with {artisan} before you confirm</AlertTitle>
          <AlertDescription>
            <p>
              Once released, the advance is paid to {artisan} before the job is done and can&apos;t easily be taken back. Take a moment
              to agree exactly what they&apos;re buying: ask for a list of the materials and their prices, and for a photo or receipt
              once they&apos;ve bought them.
            </p>
            <Link href={messagesRoute("customer", bookingChatKey(booking.id))} className="font-medium text-hw-secondary underline-offset-4 hover:underline">
              Message {artisan}
            </Link>
          </AlertDescription>
        </Alert>

        <Field orientation="horizontal" className="items-start">
          <Checkbox id={checkboxId} checked={checked} disabled={isPending} onCheckedChange={(value) => setChecked(value === true)} />
          <FieldLabel htmlFor={checkboxId} className="leading-relaxed font-normal">
            {request.acknowledgement}
          </FieldLabel>
        </Field>

        <DialogFooter>
          <Button variant="outline" onClick={() => close(false)} disabled={isPending}>
            Not yet
          </Button>
          <SubmitButton
            type="button"
            size="default"
            pending={isPending}
            pendingText="Confirming…"
            disabled={!checked || !request.acknowledgement}
            onClick={() => mutate(request.id, { onSuccess: () => close(false) })}
          >
            Confirm and release
          </SubmitButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const DECLINE_REASONS = ["This wasn't agreed with me", "The amount is too high", "I've already bought the materials", "The job doesn't need materials"]

const RequestCard = ({ request, viewer, children }: { request: AdvanceRequest, viewer: BookingViewer, children?: React.ReactNode }) => {
  const released = request.status === "RELEASED"
  const whereItWent = request.sent_to_bank ? "Sent to the artisan's bank" : "Added to the artisan's balance"

  return (
    <li className="flex flex-col gap-2 rounded-xl border border-hw-grey-200 bg-white p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-hw-grey-900 tabular-nums">{formatNairaAmount(request.amount)}</span>
        <AdvanceStatusBadge status={request.status} viewer={viewer} />
      </div>
      <p className="text-[13px] leading-relaxed whitespace-pre-line text-hw-grey-700">{request.reason}</p>
      {request.note && <p className="text-xs text-hw-grey-500">{request.note}</p>}
      {viewer === "customer" && <AdvanceAcknowledgement who="you" text={request.acknowledgement} at={request.customer_acknowledged_at} />}
      <p className="text-xs text-hw-grey-500">
        Asked {formatActivityDate(request.created_at)}
        {released && request.released_at && ` · Released ${formatActivityDate(request.released_at)}`}
        {released && viewer === "artisan" && ` · ${request.sent_to_bank ? "Sent to your bank" : "In your balance"}`}
        {released && viewer === "customer" && ` · ${whereItWent}`}
      </p>
      {children && <div className="flex flex-wrap justify-end gap-2 pt-1">{children}</div>}
    </li>
  )
}

/**
 * Advances on a paid job: what's been released, every request, and what each side can do. The artisan asks
 * (up to half of what the customer paid), the customer confirms it's genuine, then our team releases it.
 */
const AdvanceSection = ({ booking, viewer }: { booking: Booking, viewer: BookingViewer }) => {
  const [dialog, setDialog] = useState<"request" | "approve" | "decline" | null>(null)
  const cancel = useCancelAdvance()
  const decline = useDeclineAdvance()
  const advance = booking.advance
  if (!advance) return null

  const isArtisan = viewer === "artisan"
  const open = openAdvance(advance.requests)
  const released = Number(advance.released)
  const closeDialog = (next: boolean) => !next && setDialog(null)
  // Nothing to show on a finished job where nobody asked for an advance
  if (!advance.requests.length && !advance.can_request) return null

  return (
    <DetailSection title="Advance">
      <p className="pb-3 text-[13px] leading-relaxed text-[#626773]">
        {isArtisan
          ? `Need money upfront, e.g. for materials? You can ask for up to ${formatNairaAmount(advance.cap)} in total, half of what the customer paid. The customer confirms it, then we release it.`
          : `${firstName(booking.artisan)} can ask for up to ${formatNairaAmount(advance.cap)} of your payment early, e.g. for materials. Nothing is released unless you confirm it's genuine.`}
      </p>

      {released > 0 && (
        <>
          <DetailRow label={isArtisan ? "Advanced to you" : "Released early"}>{formatNairaAmount(released)}</DetailRow>
          {isArtisan && booking.agreed_amount && (
            <DetailRow label="Still to come when the job is done">
              {formatNairaAmount(Math.max(artisanEarnings(bookingPrice(booking)) - released, 0))}
            </DetailRow>
          )}
        </>
      )}

      {advance.requests.length > 0 && (
        <ul className="flex flex-col gap-2 pt-2">
          {advance.requests.map((request) => (
            <RequestCard key={request.id} request={request} viewer={viewer}>
              {isArtisan && request.id === open?.id && (
                <SubmitButton type="button" size="sm" variant="outline" pending={cancel.isPending} pendingText="Withdrawing…" onClick={() => cancel.mutate(request.id)}>
                  <X data-icon="inline-start" />
                  Withdraw request
                </SubmitButton>
              )}
              {!isArtisan && request.id === open?.id && request.status === "PENDING" && (
                <>
                  <Button size="sm" variant="outline" onClick={() => setDialog("decline")}>
                    <X data-icon="inline-start" />
                    Decline
                  </Button>
                  <Button size="sm" onClick={() => setDialog("approve")}>
                    <Check data-icon="inline-start" />
                    Confirm it&apos;s genuine
                  </Button>
                </>
              )}
            </RequestCard>
          ))}
        </ul>
      )}

      {isArtisan && advance.can_request && Number(advance.available) > 0 && (
        <Button variant="outline" className="mt-3 w-full" onClick={() => setDialog("request")}>
          <BanknoteArrowUp data-icon="inline-start" />
          Ask for an advance
        </Button>
      )}

      {isArtisan && <RequestAdvanceDialog booking={booking} open={dialog === "request"} onOpenChange={closeDialog} />}
      {!isArtisan && open && (
        <>
          <ApproveDialog booking={booking} request={open} open={dialog === "approve"} onOpenChange={closeDialog} />
          <ReasonDialog
            open={dialog === "decline"}
            onOpenChange={closeDialog}
            title={`Decline the ${formatNairaAmount(open.amount)} advance?`}
            description={`We won't release anything, and we'll let ${firstName(booking.artisan)} know. Your payment stays with us until the job is done.`}
            quickReasons={DECLINE_REASONS}
            placeholder="Tell the artisan why (optional)"
            submitLabel="Decline"
            cancelLabel="Back"
            minLength={0}
            pending={decline.isPending}
            onSubmit={(reason, done) => decline.mutate({ id: open.id, reason }, { onSuccess: done })}
          />
        </>
      )}
    </DetailSection>
  )
}

/** One line on a booking row when an advance request is waiting on someone */
export const AdvanceNotice = ({ booking, viewer, className }: { booking: Booking, viewer: BookingViewer, className?: string }) => {
  const open = openAdvance(booking.advance?.requests)
  if (!open) return null
  const waitingOnYou = viewer === "customer" && open.status === "PENDING"
  const text = viewer === "customer"
    ? open.status === "PENDING"
      ? `${firstName(booking.artisan)} asked for a ${formatNairaAmount(open.amount)} advance. Open Details to answer.`
      : `You confirmed a ${formatNairaAmount(open.amount)} advance. Our team will release it shortly.`
    : open.status === "PENDING"
      ? `Your ${formatNairaAmount(open.amount)} advance request is waiting for the customer.`
      : `The customer confirmed your ${formatNairaAmount(open.amount)} advance. Our team will release it shortly.`

  return (
    <p className={cn("flex items-center gap-1.5 text-xs font-medium", waitingOnYou ? "text-hw-text-warning" : "text-hw-secondary", className)}>
      <Hourglass className="size-3.5 shrink-0" />
      {text}
    </p>
  )
}

export default AdvanceSection
