"use client"

import Link from "next/link"
import QueryContent from "@/components/account/query-content"
import { DetailSheet } from "@/components/shared/detail-sheet"
import { DetailRow, DetailSection } from "@/components/shared/details-part"
import { UseAvatar } from "@/components/shared/use-avatar"
import VerificationBadge from "@/components/shared/verification-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useSignupsByCode } from "@/hooks/admin/use-users"
import { formatActivityDay } from "@/lib/format"
import { usersByCodeRoute } from "@/lib/routes"
import { sidesLabel, userSides } from "@/lib/sides"
import type { Marketer } from "@/types/admin/marketers"
import type { AdminUser } from "@/types/admin/users"

const isArtisan = (user: AdminUser) => userSides(user).includes("ARTISAN")

/** "3 signups · 2 customers · 1 artisan". Someone with both sides is one signup, counted under each side */
const summary = (users: AdminUser[]) => {
  const count = (total: number, noun: string) => `${total} ${noun}${total === 1 ? "" : "s"}`
  const customers = users.filter((user) => userSides(user).includes("USER")).length
  const artisans = users.filter(isArtisan).length
  const both = customers + artisans - users.length
  return [count(users.length, "signup"), count(customers, "customer"), count(artisans, "artisan"), both > 0 && `${both} with both`]
    .filter(Boolean)
    .join(" · ")
}

const SignupItem = ({ user }: { user: AdminUser }) => (
  <li className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
    <UseAvatar src={user.profile_image ?? ""} name={user.name} aspectRatio="size-9" className="text-xs" />
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <span className="truncate text-sm font-medium text-hw-grey-900">{user.name}</span>
      <span className="text-xs text-hw-grey-500 tabular-nums">{user.contact}</span>
      <div className="flex flex-wrap gap-1.5">
        <Badge variant="secondary">{sidesLabel(userSides(user))}</Badge>
        {isArtisan(user) && <VerificationBadge status={user.verification_status} />}
        {!user.is_active && <Badge variant="destructive">Deactivated</Badge>}
      </div>
    </div>
    <time dateTime={user.date_joined} className="shrink-0 text-xs text-hw-grey-500">{formatActivityDay(user.date_joined)}</time>
  </li>
)

/** Everyone who signed up with a marketer's code, newest first */
const SignupsSheet = ({ marketer, onClose }: { marketer: Marketer | null, onClose: () => void }) => {
  const { data = [], isPending, isError, refetch } = useSignupsByCode(marketer?.code)

  return (
    <DetailSheet open={marketer !== null} onOpenChange={(open) => !open && onClose()} title="Marketer">
      {marketer && (
        <div className="divide-y divide-hw-grey-200">
          <div className="pb-5">
            <p className="flex flex-wrap items-center gap-2 pb-2 text-lg font-semibold text-hw-grey-900">
              {marketer.name}
              {!marketer.is_active && <Badge variant="secondary">Deactivated</Badge>}
            </p>
            <DetailRow label="Referral Code">{marketer.code}</DetailRow>
            <DetailRow label="Phone">{marketer.phone}</DetailRow>
            <DetailRow label="State">{marketer.state || "Not set"}</DetailRow>
            <DetailRow label="Areas">{marketer.areas.join(", ")}</DetailRow>
          </div>
          <DetailSection title="Signups">
            <QueryContent
              isPending={isPending}
              isError={isError}
              onRetry={() => refetch()}
              isEmpty={data.length === 0}
              empty={<p className="py-6 text-center text-sm text-hw-grey-500">Nobody has signed up with this code yet.</p>}
            >
              <p className="pb-4 text-sm text-hw-grey-700">{summary(data)}</p>
              <ul className="flex flex-col divide-y divide-hw-border">
                {data.map((user) => (
                  <SignupItem key={user.id} user={user} />
                ))}
              </ul>
            </QueryContent>
          </DetailSection>
          <div className="pt-5">
            <Button variant="outline" className="w-full" render={<Link href={usersByCodeRoute(marketer.code)} />} nativeButton={false}>
              Open in User Management
            </Button>
          </div>
        </div>
      )}
    </DetailSheet>
  )
}

export default SignupsSheet
