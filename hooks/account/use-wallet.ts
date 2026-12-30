import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { formatNairaAmount } from "@/lib/format"
import { queryKeys } from "@/lib/query/keys"
import { requestWithdrawalMutation, updateBankDetailsMutation, walletQuery } from "@/services/account/wallet"

export const useWallet = () => useQuery(walletQuery())

const useRefreshWallet = () => {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: queryKeys.account.wallet() })
}

export const useRequestWithdrawal = () => {
  const refresh = useRefreshWallet()

  return useMutation({
    ...requestWithdrawalMutation(),
    meta: { silentError: true },
    onSuccess: async ({ amount }) => {
      await refresh()
      toast.success(`Your ${formatNairaAmount(amount)} withdrawal request has been submitted. We'll review it within 24 hours and email you once it's sent.`)
    },
  })
}

export const useUpdateBankDetails = () => {
  const refresh = useRefreshWallet()

  return useMutation({
    ...updateBankDetailsMutation(),
    meta: { silentError: true },
    onSuccess: async () => {
      await refresh()
      toast.success("Bank account updated")
    },
  })
}
