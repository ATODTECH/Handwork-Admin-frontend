export type UserFilter = "all" | "customers" | "artisans" | "both" | "staff" | "deactivated"

export type UserCounts = Record<UserFilter, number>

/** An account as staff see it, from `GET /api/admin/users` */
export interface AdminUser {
  id: string
  name: string
  email: string
  contact: string
  /** The side last used */
  role: "USER" | "ARTISAN"
  /** When each side was added; null without that side */
  customer_since: string | null
  artisan_since: string | null
  is_staff: boolean
  is_active: boolean
  profile_image: string | null
  address: string | null
  city: string | null
  state: string | null
  date_joined: string
  last_login: string | null
  verification_status: "PENDING" | "APPROVED" | "REJECTED"
  wallet_balance: string
  bookings: number
  /** Not yet finished, cancelled or settled */
  open_bookings: number
  /** The code they signed up with and whose it is; null if they didn't use one */
  referral: { code: string, owner: string | null, kind: "MARKETER" | "FRIEND" } | null
}
