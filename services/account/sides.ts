import { mutationOptions, queryOptions } from "@tanstack/react-query"
import type { AccountRole } from "@/lib/auth/session"
import { accountHttp } from "@/lib/http/client"
import { mutationKeys, queryKeys } from "@/lib/query/keys"
import type { AccountSides } from "@/types/account/sides"
import type { AccountLoginRes } from "@/types/site/auth"

/** Adding and switching answer like signing in does: the access token says which side is in use */
export const sidesService = {
  get: (signal?: AbortSignal) => accountHttp.get<AccountSides>("/api/account/sides", { signal }),
  // Can be slow like sign-up: the API emails the person
  add: (side: AccountRole) => accountHttp.post<AccountLoginRes>("/api/account/sides", { side }, { timeout: 90_000 }),
  switchTo: (side: AccountRole) => accountHttp.post<AccountLoginRes>("/api/account/switch", { side }),
  /** With a session that isn't stored yet (signing back in on the lock screen) */
  switchWith: (access: string, side: AccountRole) =>
    accountHttp.post<AccountLoginRes>("/api/account/switch", { side }, { skipAuth: true, headers: { Authorization: `Bearer ${access}` } }),
}

export const accountSidesQuery = (side: AccountRole) =>
  queryOptions({
    queryKey: queryKeys.account.sides(side),
    queryFn: ({ signal }) => sidesService.get(signal),
    refetchOnWindowFocus: true,
  })

export interface SideChange {
  side: AccountRole
  /** Add the side first, rather than switch to one they have */
  add?: boolean
  /** A page on that side to open, instead of its home */
  next?: string
}

export const changeSideMutation = () =>
  mutationOptions({
    mutationKey: mutationKeys.account.changeSide,
    mutationFn: ({ side, add }: SideChange) => (add ? sidesService.add(side) : sidesService.switchTo(side)),
  })
