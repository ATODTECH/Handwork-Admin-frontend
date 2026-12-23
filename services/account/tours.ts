import { queryOptions } from "@tanstack/react-query"
import { accountSession } from "@/lib/auth/session"
import { accountHttp } from "@/lib/http/client"
import { queryKeys } from "@/lib/query/keys"

export interface SeenTours {
  /** Tour ids, e.g. ["customer"] */
  seen: string[]
}

/** Where a set of tours keeps its "seen" flags: the customer/artisan session or the staff session */
export interface TourStore {
  queryKey: readonly unknown[]
  fetchSeen: (signal?: AbortSignal) => Promise<SeenTours>
  markSeen: (tour: string) => Promise<SeenTours>
  /** The signed-in person, so this browser's copy of the flag is per account */
  userId: () => string | null
}

/** Same endpoint for both sessions: the API keeps the list on the signed-in user */
export const accountTourStore: TourStore = {
  queryKey: queryKeys.account.tours(),
  fetchSeen: (signal) => accountHttp.get<SeenTours>("/api/tours", { signal }),
  markSeen: (tour) => accountHttp.post<SeenTours>("/api/tours", { tour }),
  userId: () => accountSession.getUserId(),
}

export const seenToursQuery = (store: TourStore = accountTourStore) =>
  queryOptions({ queryKey: store.queryKey, queryFn: ({ signal }) => store.fetchSeen(signal), staleTime: Infinity })

