import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { mutationKeys, queryKeys } from "@/lib/query/keys"
import { advancesService } from "@/services/account/advances"

/** Runs an advance action, then refreshes bookings (which carry their advances) and the wallet */
const useAdvanceMutation = <T,>(mutationKey: readonly string[], mutationFn: (input: T) => Promise<unknown>, done: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey,
    mutationFn,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.account.all })
      toast.success(done)
    },
  })
}

/** The artisan asks for part of the job's payment upfront */
export const useRequestAdvance = () =>
  useAdvanceMutation(mutationKeys.account.requestAdvance, advancesService.request, "Request sent. We'll let you know once the customer answers.")

/** The artisan withdraws a request nobody has released yet */
export const useCancelAdvance = () =>
  useAdvanceMutation(mutationKeys.account.cancelAdvance, advancesService.cancel, "Request withdrawn")

/** The customer confirms the request is genuine; an admin then releases it */
export const useApproveAdvance = () =>
  useAdvanceMutation(mutationKeys.account.approveAdvance, advancesService.approve, "Thanks. Our team will release it to the artisan shortly.")

export const useDeclineAdvance = () =>
  useAdvanceMutation(mutationKeys.account.declineAdvance, advancesService.decline, "Declined. We've let the artisan know.")
