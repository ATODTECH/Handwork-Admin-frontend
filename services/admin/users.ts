import { mutationOptions, queryOptions } from "@tanstack/react-query"
import { http } from "@/lib/http/client"
import { mutationKeys, queryKeys } from "@/lib/query/keys"
import type { AdminUser, UserCounts, UserFilter } from "@/types/admin/users"

// Staff-only endpoints; router routes have no trailing slash
export const adminUsersService = {
  /** `code`: only people who signed up with that referral code; "" for everyone */
  list: (status: UserFilter, code: string, signal?: AbortSignal) =>
    http.get<AdminUser[]>("/api/admin/users", { params: { status, ...(code && { referral_code: code }) }, signal }),
  counts: (code: string, signal?: AbortSignal) =>
    http.get<UserCounts>("/api/admin/users/counts", { params: code ? { referral_code: code } : undefined, signal }),
  /** Blocks sign-in and hides an artisan from customers; the reason is emailed to them */
  deactivate: ({ id, reason }: { id: string, reason: string }) => http.post<AdminUser>(`/api/admin/users/${id}/deactivate`, { reason }),
  reactivate: (id: string) => http.post<AdminUser>(`/api/admin/users/${id}/reactivate`),
}

export const adminUsersQuery = (status: UserFilter, code: string) =>
  queryOptions({
    queryKey: queryKeys.admin.users(status, code),
    queryFn: ({ signal }) => adminUsersService.list(status, code, signal),
  })

export const adminUserCountsQuery = (code: string) =>
  queryOptions({
    queryKey: queryKeys.admin.userCounts(code),
    queryFn: ({ signal }) => adminUsersService.counts(code, signal),
  })

export const deactivateUserMutation = () =>
  mutationOptions({
    mutationKey: mutationKeys.admin.deactivateUser,
    mutationFn: adminUsersService.deactivate,
  })

export const reactivateUserMutation = () =>
  mutationOptions({
    mutationKey: mutationKeys.admin.reactivateUser,
    mutationFn: adminUsersService.reactivate,
  })
