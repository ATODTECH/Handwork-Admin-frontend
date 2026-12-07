"use client"

import SubmitButton from "@/components/form/submit-button"
import AdvanceAcknowledgement from "@/components/shared/advance-acknowledgement"
import { DetailRow } from "@/components/shared/details-part"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useReleaseAdvance } from "@/hooks/admin/use-advances"
import { formatActivityDate, formatNairaAmount } from "@/lib/format"
import type { AdvanceForReview } from "@/types/admin/advances"

interface ReleaseDialogProps {
  advance: AdvanceForReview | null
  onOpenChange: (open: boolean) => void
}

/** Releasing pays real money (in live mode), so staff see the job, the reason and the limit first */
const ReleaseDialog = ({ advance, onOpenChange }: ReleaseDialogProps) => {
  const { mutate, isPending } = useReleaseAdvance()

  return (
    <Dialog open={advance !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Release {advance && formatNairaAmount(advance.amount)} to {advance?.artisan.name}?</DialogTitle>
          <DialogDescription>
            If their bank account is verified, Paystack sends it there straight away; otherwise it goes to their balance. It comes off what
            they&apos;re paid when the job is released.
          </DialogDescription>
        </DialogHeader>
        {advance && (
          <>
            <p className="rounded-xl bg-secondary px-4 py-3 text-sm leading-relaxed whitespace-pre-line text-hw-grey-900">{advance.reason}</p>
            <div className="flex flex-col gap-1 text-sm">
              <DetailRow label="Customer">{advance.client.name}</DetailRow>
              <DetailRow label="Confirmed by the customer">
                {advance.customer_responded_at ? formatActivityDate(advance.customer_responded_at) : "Not yet"}
              </DetailRow>
              <DetailRow label="Job">{advance.job.services.join(", ")} · #{advance.booking} ({advance.job.status})</DetailRow>
              <DetailRow label="Customer paid">{formatNairaAmount(advance.job.paid)}</DetailRow>
              <DetailRow label="Advanced before">{formatNairaAmount(advance.job.released)}</DetailRow>
              <DetailRow label="Limit left (half of what was paid)">{formatNairaAmount(advance.job.available)}</DetailRow>
            </div>
            <AdvanceAcknowledgement text={advance.customer_acknowledgement} at={advance.customer_acknowledged_at} />
          </>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isPending}>
            Cancel
          </Button>
          <SubmitButton
            type="button"
            size="default"
            pending={isPending}
            pendingText="Releasing…"
            onClick={() => advance && mutate(advance.id, { onSettled: () => onOpenChange(false) })}
          >
            Release advance
          </SubmitButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ReleaseDialog
