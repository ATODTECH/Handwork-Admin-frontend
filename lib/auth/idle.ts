/**
 * Idle tracking for the signed-in areas, shared by every tab of the browser through localStorage:
 * activity in one tab keeps the others signed in, and a lock or unlock in one reaches the rest.
 * Client-only.
 */

/** The staff console and the customer/artisan dashboards are separate sessions */
export type SessionScope = "admin" | "account"

/** Time without activity before the session locks */
export const IDLE_LIMIT_MS: Record<SessionScope, number> = {
  admin: 30 * 60_000,
  account: 2 * 60 * 60_000,
}

/** How long before the lock the "Still there?" warning appears */
export const WARNING_MS = 60_000

const activityKey = (scope: SessionScope) => `hw_${scope}_last_activity`

/** When this session was last used, in any tab; null if never recorded in this browser */
export const lastActivity = (scope: SessionScope): number | null => {
  const value = Number(window.localStorage.getItem(activityKey(scope)))
  return Number.isFinite(value) && value > 0 ? value : null
}

export const recordActivity = (scope: SessionScope) => {
  try {
    window.localStorage.setItem(activityKey(scope), String(Date.now()))
  } catch {
    // Storage full or blocked: idle tracking then works per tab only
  }
}

// While a session is locked its API client sends nothing and never redirects to sign-in: the lock screen owns the page
const locked = new Set<SessionScope>()

export const sessionLock = {
  lock: (scope: SessionScope) => void locked.add(scope),
  unlock: (scope: SessionScope) => void locked.delete(scope),
  isLocked: (scope: SessionScope) => locked.has(scope),
}
