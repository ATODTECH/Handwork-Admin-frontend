import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { formatNairaAmount } from "@/lib/format"
import { queryKeys } from "@/lib/query/keys"
import { advanceCountsQuery, advancesQuery, rejectAdvanceMutation, releaseAdvanceMutation } from "@/services/admin/advances"
import type { AdvanceFilter } from "@/types/admin/advances"

export const useAdvances = (status: AdvanceFilter) => useQuery(advancesQuery(status))

export const useAdvanceCounts = () => useQuery(advanceCountsQuery())

/** A decision moves the request between tabs and can create a payout, so refresh those and the notifications */
const useRefreshAdvances = () => {
  const queryClient = useQueryClient()
  return () => Promise.all([
    queryClient.invalidateQueries({ queryKey: queryKeys.admin.advancesRoot() }),
    queryClient.invalidateQueries({ queryKey: queryKeys.admin.withdrawalsRoot() }),
    queryClient.invalidateQueries({ queryKey: [...queryKeys.admin.all, "notifications"] }),
  ])
}

export const useReleaseAdvance = () => {
  const refresh = useRefreshAdvances()
  return useMutation({
    ...releaseAdvanceMutation(),
    onSuccess: async ({ amount, artisan, sent_to_bank, withdrawal_status }) => {
      await refresh()
      // Paystack can refuse the transfer; the money then stays in the artisan's balance
      if (withdrawal_status === "FAILED") toast.error(`Released, but Paystack couldn't send it, so ${formatNairaAmount(amount)} is in ${artisan.name}'s balance.`)
      else if (sent_to_bank) toast.success(`${formatNairaAmount(amount)} is on its way to ${artisan.name}'s bank.`)
      else toast.success(`${formatNairaAmount(amount)} was added to ${artisan.name}'s balance.`)
    },
  })
}

export const useRejectAdvance = () => {
  const refresh = useRefreshAdvances()
  return useMutation({
    ...rejectAdvanceMutation(),
    onSuccess: async ({ artisan }) => {
      await refresh()
      toast.success(`Rejected. We've told ${artisan.name} and the customer.`)
    },
  })
}
