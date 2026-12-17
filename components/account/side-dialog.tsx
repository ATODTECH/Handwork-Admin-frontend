"use client"

import SubmitButton from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useChangeSide } from "@/hooks/account/use-sides"
import type { AccountRole } from "@/lib/auth/session"
import { otherSide, SIDES } from "@/lib/sides"

const ADD_COPY: Record<AccountRole, { description: string, submit: string }> = {
  USER: {
    description: "Hire other artisans with the same email, phone number, and password. Your artisan side stays as it is.",
    submit: "Add Customer Side",
  },
  ARTISAN: {
    description: "Offer your services with the same login. You'll add your ID, location, services, and bank details, then our team reviews them.",
    submit: "Start Setup",
  },
}

interface SideDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The side to add or switch to */
  side: AccountRole
  mode: "add" | "switch"
  /** The page they were trying to open on that side */
  next?: string
}

/** Confirms adding the account's other side, or switching to it to open a page that lives there */
const SideDialog = ({ open, onOpenChange, side, mode, next }: SideDialogProps) => {
  const { mutate, isPending, isSuccess } = useChangeSide()
  const adding = mode === "add"
  // Stays busy until the new page has loaded
  const busy = isPending || isSuccess
  const { label, name, withArticle } = SIDES[side]

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !busy && onOpenChange(nextOpen)}>
      <DialogContent className="font-site sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{adding ? `Add ${withArticle} side?` : `Switch to your ${name} side?`}</DialogTitle>
          <DialogDescription>
            {adding ? ADD_COPY[side].description : `That page is on your ${name} side. You're on your ${SIDES[otherSide(side)].name} side now.`}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={busy}>
            {adding ? "Cancel" : "Stay Here"}
          </Button>
          <SubmitButton
            type="button"
            size="default"
            pending={busy}
            pendingText={adding ? "Adding…" : "Switching…"}
            onClick={() => mutate({ side, add: adding, next })}
          >
            {adding ? ADD_COPY[side].submit : `Switch to ${label}`}
          </SubmitButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default SideDialog
