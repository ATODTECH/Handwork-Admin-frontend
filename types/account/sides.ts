import type { AccountRole } from "@/lib/auth/session"
import type { VerificationStatus } from "@/types/account/artisan"

/** From `GET /api/account/sides`: one login can have a customer side, an artisan side or both */
export interface AccountSides {
  /** The side this session is using */
  side: AccountRole
  sides: AccountRole[]
  /** The side that can still be added; empty while the feature is off for this account */
  can_add: AccountRole[]
  /** Unread notifications per side */
  unread: Partial<Record<AccountRole, number>>
  artisan: { onboarded: boolean, verification_status: VerificationStatus } | null
}
