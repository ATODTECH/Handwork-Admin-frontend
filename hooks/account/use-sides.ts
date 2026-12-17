import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { openSession, useAccountProfile } from "@/hooks/site/use-auth"
import { accountTokens, type AccountRole } from "@/lib/auth/session"
import { revokeRefreshToken } from "@/lib/http/client"
import type { ApiError } from "@/lib/http/errors"
import { pageNotice } from "@/lib/page-notice"
import { accountHome } from "@/lib/routes"
import { otherSide, SIDES, sideOfPath } from "@/lib/sides"
import { accountSidesQuery, changeSideMutation, type SideChange } from "@/services/account/sides"

/** Dashboards only: on the public site an expired session would send the visitor to sign in */
export const useAccountSides = () => {
  const profile = useAccountProfile()
  const { data } = useQuery({ ...accountSidesQuery(profile?.role ?? "USER"), enabled: !!profile, meta: { silentError: true } })
  const side = profile?.role ?? null
  const other = side ? otherSide(side) : null
  return {
    data,
    side,
    other,
    hasOther: !!other && !!data?.sides.includes(other),
    canAddOther: !!other && !!data?.can_add.includes(other),
    otherUnread: (other && data?.unread[other]) || 0,
  }
}

/** People with both sides confirm their password before money moves (the API insists on it) */
export const useNeedsPassword = (error: ApiError | null) => useAccountSides().hasOther || !!error?.fieldErrors.password

const changedNotice = (side: AccountRole, added?: boolean) => {
  if (!added) return `You're now on your ${SIDES[side].name} side.`
  return side === "USER" ? "Your customer side is ready." : "Your artisan side is added. Finish setting it up to get jobs."
}

/**
 * Adds the other side or switches to it, then loads that side's dashboard from scratch: a full page load drops
 * every cached query and open chat connection belonging to the side they were on.
 */
export const useChangeSide = () => {
  const queryClient = useQueryClient()

  return useMutation({
    ...changeSideMutation(),
    onSuccess: async (data, { add, next }: SideChange) => {
      await queryClient.cancelQueries()
      // Finished before the page goes, or the browser would drop it and the old session would stay valid
      await revokeRefreshToken(accountTokens)
      const { role, onboarded } = openSession(data)
      pageNotice.set(changedNotice(role, add))
      window.location.assign(onboarded && next && sideOfPath(next) === role ? next : accountHome(role, onboarded))
    },
  })
}
