"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DetailSheet } from "@/components/shared/detail-sheet"
import { DetailRow, DetailSection } from "@/components/shared/details-part"
import { UseAvatar } from "@/components/shared/use-avatar"
import SubmitButton from "@/components/form/submit-button"
import { useReactivateUser } from "@/hooks/admin/use-users"
import { formatActivityDate, formatNairaAmount } from "@/lib/format"
import { ROUTES } from "@/lib/routes"
import { sidesLabel, userSides } from "@/lib/sides"
import Link from "next/link"
import type { AdminUser } from "@/types/admin/users"

const REVIEW_LABEL = { PENDING: "Not Approved Yet", APPROVED: "Approved", REJECTED: "Changes Requested" } as const

const roleLabel = (user: AdminUser) => (user.is_staff ? "Staff" : sidesLabel(userSides(user)))

interface UserSheetProps {
  user: AdminUser | null
  onOpenChange: (open: boolean) => void
  onDeactivate: (user: AdminUser) => void
}

/** One account's details, and deactivating or reactivating it. ID documents stay on the artisan review */
const UserSheet = ({ user, onOpenChange, onDeactivate }: UserSheetProps) => {
  const { mutate: reactivate, isPending } = useReactivateUser()

  return (
    <DetailSheet open={user !== null} onOpenChange={onOpenChange} title="User">
      {user && (
        <div className="divide-y divide-hw-grey-200">
          <div className="flex items-center gap-4 pb-5">
            <UseAvatar src={user.profile_image ?? ""} name={user.name} aspectRatio="size-14" />
            <div className="flex min-w-0 flex-col items-start gap-1.5">
              <span className="truncate text-lg font-semibold text-hw-grey-900">{user.name}</span>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="secondary">{roleLabel(user)}</Badge>
                {!user.is_active && <Badge variant="destructive">Deactivated</Badge>}
              </div>
            </div>
          </div>

          <DetailSection title="Account">
            <DetailRow label="Joined">{formatActivityDate(user.date_joined)}</DetailRow>
            {user.customer_since && user.artisan_since && (
              <>
                <DetailRow label="Customer Since">{formatActivityDate(user.customer_since)}</DetailRow>
                <DetailRow label="Artisan Since">{formatActivityDate(user.artisan_since)}</DetailRow>
              </>
            )}
            <DetailRow label="Referral Code">
              {user.referral ? [user.referral.code, user.referral.owner && `(${user.referral.owner})`].filter(Boolean).join(" ") : "None"}
            </DetailRow>
            <DetailRow label="Last Signed In">{user.last_login ? formatActivityDate(user.last_login) : "No record"}</DetailRow>
            <DetailRow label="Bookings">{user.bookings}</DetailRow>
            <DetailRow label="Open Bookings">{user.open_bookings}</DetailRow>
          </DetailSection>

          <DetailSection title="Contact and Location">
            <DetailRow label="Email">{user.email}</DetailRow>
            <DetailRow label="Phone">{user.contact}</DetailRow>
            <DetailRow label="Address">{user.address}</DetailRow>
            <DetailRow label="City">{user.city}</DetailRow>
            <DetailRow label="State">{user.state}</DetailRow>
          </DetailSection>

          {userSides(user).includes("ARTISAN") && !user.is_staff && (
            <DetailSection title="Artisan">
              <DetailRow label="Review">{REVIEW_LABEL[user.verification_status]}</DetailRow>
              <DetailRow label="Wallet">{formatNairaAmount(user.wallet_balance)}</DetailRow>
              <Button variant="outline" className="mt-3 w-full" render={<Link href={ROUTES.artisans} />} nativeButton={false}>
                Open Artisan Reviews
              </Button>
            </DetailSection>
          )}

          {user.is_staff ? (
            <p className="pt-5 text-xs text-hw-grey-500">Staff accounts are managed in Settings, under Staff.</p>
          ) : (
            <div className="pt-5">
              {user.is_active ? (
                <Button variant="destructive" className="w-full" onClick={() => onDeactivate(user)}>
                  Deactivate Account
                </Button>
              ) : (
                <SubmitButton
                  type="button"
                  size="default"
                  className="w-full"
                  pending={isPending}
                  pendingText="Reactivating…"
                  onClick={() => reactivate(user.id, { onSuccess: () => onOpenChange(false) })}
                >
                  Reactivate Account
                </SubmitButton>
              )}
            </div>
          )}
        </div>
      )}
    </DetailSheet>
  )
}

export default UserSheet
