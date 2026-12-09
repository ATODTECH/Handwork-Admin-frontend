import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { formatNairaAmount } from "@/lib/format"
import { queryKeys } from "@/lib/query/keys"
import {
  approveWithdrawalMutation,
  checkWithdrawalMutation,
  rejectWithdrawalMutation,
  withdrawalCountsQuery,
  withdrawalsQuery,
} from "@/services/admin/withdrawals"
import type { WithdrawalFilter } from "@/types/admin/withdrawals"

export const useWithdrawals = (status: WithdrawalFilter) => useQuery(withdrawalsQuery(status))

export const useWithdrawalCounts = () => useQuery(withdrawalCountsQuery())

/** A decision moves the withdrawal between tabs, so refetch every list and the counts */
const useRefreshWithdrawals = () => {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: queryKeys.admin.withdrawalsRoot() })
}

export const useApproveWithdrawal = () => {
  const refresh = useRefreshWithdrawals()
  return useMutation({
    ...approveWithdrawalMutation(),
    onSuccess: async ({ amount, artisan, status, note }) => {
      await refresh()
      // Paystack can refuse a transfer (e.g. not enough balance); the API then refunds the artisan
      if (status === "FAILED") toast.error(`Paystack couldn't send it, so it was refunded to ${artisan.name}. ${note}`)
      else toast.success(`${formatNairaAmount(amount)} is on its way to ${artisan.name}.`)
    },
  })
}

/** For a withdrawal stuck sending (e.g. Paystack abandoned it and sent no webhook): settles it as Paystack says */
export const useCheckWithdrawal = () => {
  const refresh = useRefreshWithdrawals()
  return useMutation({
    ...checkWithdrawalMutation(),
    onSuccess: async ({ amount, artisan, status, note }) => {
      await refresh()
      if (status === "PAID") toast.success(`Paystack sent ${formatNairaAmount(amount)} to ${artisan.name}.`)
      else if (status === "FAILED") toast.error(`It didn't go through, so ${formatNairaAmount(amount)} is back in ${artisan.name}'s balance. ${note}`)
      else toast.info(note || "Paystack is still sending it. Check again later.")
    },
  })
}

export const useRejectWithdrawal = () => {
  const refresh = useRefreshWithdrawals()
  return useMutation({
    ...rejectWithdrawalMutation(),
    onSuccess: async ({ amount, artisan }) => {
      await refresh()
      toast.success(`${formatNairaAmount(amount)} was returned to ${artisan.name}'s balance.`)
    },
  })
}
