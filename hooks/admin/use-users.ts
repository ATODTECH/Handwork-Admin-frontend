import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { queryKeys } from "@/lib/query/keys"
import { adminUserCountsQuery, adminUsersQuery, deactivateUserMutation, reactivateUserMutation } from "@/services/admin/users"
import type { UserFilter } from "@/types/admin/users"

/** `code`: only people who signed up with that referral code; "" for everyone */
export const useAdminUsers = (status: UserFilter, code: string) => useQuery(adminUsersQuery(status, code))

/** Everyone who signed up with a referral code, newest first; waits until there's a code */
export const useSignupsByCode = (code?: string) => useQuery({ ...adminUsersQuery("all", code ?? ""), enabled: !!code })

export const useAdminUserCounts = (code: string) => useQuery(adminUserCountsQuery(code))

/** Moves the account between tabs and can change the artisan and dashboard figures, so refetch them */
const useRefreshAccounts = () => {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.usersRoot() }),
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.artisansRoot() }),
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.overview() }),
    ])
}

export const useDeactivateUser = () => {
  const refresh = useRefreshAccounts()
  return useMutation({
    ...deactivateUserMutation(),
    onSuccess: async ({ name }) => {
      await refresh()
      toast.success(`${name} has been deactivated.`)
    },
  })
}

export const useReactivateUser = () => {
  const refresh = useRefreshAccounts()
  return useMutation({
    ...reactivateUserMutation(),
    onSuccess: async ({ name }) => {
      await refresh()
      toast.success(`${name} can sign in again.`)
    },
  })
}
