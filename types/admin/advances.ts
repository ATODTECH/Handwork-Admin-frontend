import type { AdvanceStatus } from "@/types/account/advances"
import type { WithdrawalStatus } from "@/types/account/wallet"

/** `?status=` on `GET /api/admin/advances` */
export type AdvanceFilter = "awaiting" | "with_customer" | "released" | "closed"

export type AdvanceCounts = Record<AdvanceFilter | "all", number>

interface Person {
  id: string
  name: string
  email: string
  contact: string | null
}

/** From `GET /api/admin/advances` (staff only); amounts in naira as decimal strings */
export interface AdvanceForReview {
  id: number
  booking: number
  amount: string
  /** What it's for, in the artisan's words */
  reason: string
  status: AdvanceStatus
  /** Why the customer declined, staff rejected it, or it was cancelled */
  note: string
  created_at: string
  customer_responded_at: string | null
  /** The words the customer ticked when confirming, stored as they were: evidence if the job goes wrong */
  customer_acknowledgement: string
  customer_acknowledged_at: string | null
  reviewed_by: string | null
  reviewed_at: string | null
  released_at: string | null
  sent_to_bank: boolean
  /** The transfer that sent it to their bank, if one was made */
  withdrawal_status: WithdrawalStatus | null
  artisan: Person
  client: Person
  job: {
    id: number
    status: string
    services: string[]
    scheduled_date: string | null
    agreed_amount: string | null
    /** What the customer paid */
    paid: string
    /** Half of what was paid: the most that can be advanced */
    cap: string
    /** Already released on this job */
    released: string
    /** What's left under the cap, not counting this request */
    available: string
  }
}
