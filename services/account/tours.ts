import { queryOptions } from "@tanstack/react-query"
import { accountHttp } from "@/lib/http/client"
import { queryKeys } from "@/lib/query/keys"

export interface SeenTours {
  /** Tour ids, e.g. ["customer"] */
  seen: string[]
}

export const toursService = {
  /** The dashboard walkthroughs this account has finished or skipped */
  seen: (signal?: AbortSignal) => accountHttp.get<SeenTours>("/api/tours", { signal }),
  markSeen: (tour: string) => accountHttp.post<SeenTours>("/api/tours", { tour }),
}

export const seenToursQuery = () =>
  queryOptions({ queryKey: queryKeys.account.tours(), queryFn: ({ signal }) => toursService.seen(signal), staleTime: Infinity })

export const markTourSeen = toursService.markSeen
