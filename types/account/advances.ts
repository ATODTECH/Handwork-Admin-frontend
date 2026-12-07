/**
 * An artisan asking for part of a paid job's money before it's done (e.g. for materials). The customer
 * confirms it's genuine, then an admin releases it (`AdvanceRequest.status` on the API).
 */
export type AdvanceStatus = "PENDING" | "APPROVED" | "RELEASED" | "DECLINED" | "REJECTED" | "CANCELLED"

/** An advance request as the customer and artisan see it; amounts in naira as decimal strings */
export interface AdvanceRequest {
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
  /**
   * What the customer ticks before confirming (while PENDING), or what they agreed to once they did. Written by the
   * API and stored word for word, so show it exactly as it is
   */
  acknowledgement: string
  customer_acknowledged_at: string | null
  released_at: string | null
  /** Released straight to the artisan's bank (otherwise it's in their wallet balance) */
  sent_to_bank: boolean
}

/** Advances on a paid booking (`booking.advance`), for its customer and artisan */
export interface BookingAdvance {
  /** What the customer paid */
  paid: string
  /** The most that can be advanced in total: half of what was paid */
  cap: string
  /** Already released to the artisan */
  released: string
  /** What the artisan can still ask for */
  available: string
  /** The artisan can ask now (the job is paid, not done, and no request is open) */
  can_request: boolean
  requests: AdvanceRequest[]
}
