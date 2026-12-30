import { mutationOptions, queryOptions } from "@tanstack/react-query"
import { http } from "@/lib/http/client"
import { mutationKeys, queryKeys } from "@/lib/query/keys"
import type { Marketer, MarketerDetails } from "@/types/admin/marketers"

// Any staff member can list them; the rest is for admins. No trailing slashes
export const adminMarketersService = {
  list: (signal?: AbortSignal) => http.get<Marketer[]>("/api/admin/marketers", { signal }),
  /** Adds a marketer (the API generates their code), or edits one when there's an `id` */
  save: ({ id, ...details }: MarketerDetails & { id?: number }) =>
    id === undefined
      ? http.post<Marketer>("/api/admin/marketers", details)
      : http.patch<Marketer>(`/api/admin/marketers/${id}`, details),
  setActive: ({ id, active }: { id: number, active: boolean }) =>
    http.post<Marketer>(`/api/admin/marketers/${id}/${active ? "reactivate" : "deactivate"}`),
}

export const marketersQuery = () =>
  queryOptions({ queryKey: queryKeys.admin.marketers(), queryFn: ({ signal }) => adminMarketersService.list(signal) })

export const saveMarketerMutation = () =>
  mutationOptions({ mutationKey: mutationKeys.admin.saveMarketer, mutationFn: adminMarketersService.save })
export const setMarketerActiveMutation = () =>
  mutationOptions({ mutationKey: mutationKeys.admin.setMarketerActive, mutationFn: adminMarketersService.setActive })
