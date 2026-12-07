import { accountHttp } from "@/lib/http/client"
import type { AdvanceRequest } from "@/types/account/advances"

/** Advance requests on paid jobs: the artisan asks or withdraws, the customer confirms or declines */
export const advancesService = {
  request: ({ bookingId, amount, reason }: { bookingId: number, amount: number, reason: string }) =>
    accountHttp.post<AdvanceRequest>("/api/advances", { booking: bookingId, amount: String(amount), reason }),
  cancel: (id: number) => accountHttp.post<AdvanceRequest>(`/api/advances/${id}/cancel`),
  /** `acknowledged`: the customer ticked that they've checked what it's for (the API refuses it otherwise) */
  approve: (id: number) => accountHttp.post<AdvanceRequest>(`/api/advances/${id}/approve`, { acknowledged: true }),
  decline: ({ id, reason }: { id: number, reason?: string }) =>
    accountHttp.post<AdvanceRequest>(`/api/advances/${id}/decline`, { reason: reason ?? "" }),
}
