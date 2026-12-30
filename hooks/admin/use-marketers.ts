import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { queryKeys } from "@/lib/query/keys"
import { marketersQuery, saveMarketerMutation, setMarketerActiveMutation } from "@/services/admin/marketers"

export const useMarketers = () => useQuery(marketersQuery())

/** Users show the marketer's name beside their code, so they're refetched too */
const useRefreshMarketers = () => {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.marketers() }),
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.usersRoot() }),
    ])
}

/** Errors show in the form */
export const useSaveMarketer = () => {
  const refresh = useRefreshMarketers()
  return useMutation({ ...saveMarketerMutation(), meta: { silentError: true }, onSuccess: refresh })
}

export const useSetMarketerActive = () => {
  const refresh = useRefreshMarketers()
  return useMutation({
    ...setMarketerActiveMutation(),
    onSuccess: async ({ name, is_active }) => {
      await refresh()
      toast.success(is_active ? `${name}'s code works again.` : `${name}'s code no longer works for new signups.`)
    },
  })
}
