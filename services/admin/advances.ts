import { mutationOptions, queryOptions } from "@tanstack/react-query"
import { http } from "@/lib/http/client"
import { mutationKeys, queryKeys } from "@/lib/query/keys"
import type { AdvanceCounts, AdvanceFilter, AdvanceForReview } from "@/types/admin/advances"

// Staff-only endpoints; router routes have no trailing slash
export const adminAdvancesService = {
  list: (status: AdvanceFilter, signal?: AbortSignal) =>
    http.get<AdvanceForReview[]>("/api/admin/advances", { params: { status }, signal }),
  counts: (signal?: AbortSignal) => http.get<AdvanceCounts>("/api/admin/advances/counts", { signal }),
  /** Pays it to the artisan: to their bank when it's verified, otherwise their wallet */
  release: (id: number) => http.post<AdvanceForReview>(`/api/admin/advances/${id}/release`),
  reject: ({ id, reason }: { id: number, reason: string }) =>
    http.post<AdvanceForReview>(`/api/admin/advances/${id}/reject`, { reason }),
}

export const advancesQuery = (status: AdvanceFilter) =>
  queryOptions({
    queryKey: queryKeys.admin.advances(status),
    queryFn: ({ signal }) => adminAdvancesService.list(status, signal),
  })

export const advanceCountsQuery = () =>
  queryOptions({
    queryKey: queryKeys.admin.advanceCounts(),
    queryFn: ({ signal }) => adminAdvancesService.counts(signal),
  })

export const releaseAdvanceMutation = () =>
  mutationOptions({ mutationKey: mutationKeys.admin.releaseAdvance, mutationFn: adminAdvancesService.release })

export const rejectAdvanceMutation = () =>
  mutationOptions({ mutationKey: mutationKeys.admin.rejectAdvance, mutationFn: adminAdvancesService.reject })
