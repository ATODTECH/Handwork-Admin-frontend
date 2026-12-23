import { session } from "@/lib/auth/session"
import { http } from "@/lib/http/client"
import { queryKeys } from "@/lib/query/keys"
import type { SeenTours, TourStore } from "@/services/account/tours"

/** The admin console's walkthroughs, saved on the staff account */
export const adminTourStore: TourStore = {
  queryKey: queryKeys.admin.tours(),
  fetchSeen: (signal) => http.get<SeenTours>("/api/tours", { signal }),
  markSeen: (tour) => http.post<SeenTours>("/api/tours", { tour }),
  userId: () => session.getUserId(),
}
