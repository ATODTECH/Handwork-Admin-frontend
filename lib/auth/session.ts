/**
 * JWT storage in first-party cookies, so the route guard (`proxy.ts`) can read them on the server.
 * Two independent sessions: admin staff, and customer/artisan accounts, so signing in to one never signs out the other.
 * Client-only: every method touches `document`.
 */
export const ACCESS_TOKEN_COOKIE = "hw_admin_access"
export const REFRESH_TOKEN_COOKIE = "hw_admin_refresh"

export const ACCOUNT_ACCESS_COOKIE = "hw_access"
export const ACCOUNT_REFRESH_COOKIE = "hw_refresh"
/** Read by the route guard to send each role to its own area */
export const ACCOUNT_ROLE_COOKIE = "hw_role"
/** "1" once an artisan has finished onboarding (always "1" for customers) */
export const ACCOUNT_ONBOARDED_COOKIE = "hw_onboarded"
/** Display name for the signed-in header */
export const ACCOUNT_NAME_COOKIE = "hw_name"
/** The side this account can still add, so the public site can offer it without asking the API */
export const ACCOUNT_CAN_ADD_COOKIE = "hw_can_add"

/** localStorage key written when a session starts, so other tabs notice a change of side */
export const SIDE_CHANGED_KEY = "hw_side_changed"

// Customer/artisan cookies outlive the API's tokens (a 1-day refresh token, renewed on every refresh): the API, and
// the idle lock in `SessionTimeout`, decide when the session ends. Staff cookies have no Max-Age at all.
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7

export type AccountRole = "USER" | "ARTISAN"

export const isAccountRole = (value: unknown): value is AccountRole => value === "USER" || value === "ARTISAN"

export interface SessionTokens {
  access: string
  refresh: string
}

export interface AccountProfile {
  role: AccountRole
  name: string
  onboarded: boolean
  canAdd?: AccountRole | null
}

const readCookie = (name: string) => {
  const match = document.cookie.split("; ").find((row) => row.startsWith(`${name}=`))
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null
}

/** `maxAge` null writes a browser-session cookie: it's gone once the browser closes */
const writeCookie = (name: string, value: string, maxAge: number | null) => {
  const secure = window.location.protocol === "https:" ? "; Secure" : ""
  const age = maxAge === null ? "" : `; Max-Age=${maxAge}`
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/${age}; SameSite=Lax${secure}`
}

/** The access token's claims (not verified: the API does that) */
const readClaims = (token: string | null): Record<string, unknown> | null => {
  const payload = token?.split(".")[1]
  if (!payload) return null
  try {
    return JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))) as Record<string, unknown>
  } catch {
    return null
  }
}

const readClaim = (token: string | null, claim: string) => {
  const value = readClaims(token)?.[claim]
  return typeof value === "string" || typeof value === "number" ? String(value) : null
}

const createTokenStore = (accessCookie: string, refreshCookie: string, maxAge: number | null) => ({
  getAccessToken: () => readCookie(accessCookie),
  getRefreshToken: () => readCookie(refreshCookie),

  /** The signed-in user's id and email, from the access token */
  getUserId: () => readClaim(readCookie(accessCookie), "user_id"),
  getEmail: () => readClaim(readCookie(accessCookie), "email"),

  save: ({ access, refresh }: SessionTokens) => {
    writeCookie(accessCookie, access, maxAge)
    writeCookie(refreshCookie, refresh, maxAge)
  },

  setAccessToken: (access: string) => writeCookie(accessCookie, access, maxAge),

  /** Removes the tokens only */
  clear: () => {
    writeCookie(accessCookie, "", 0)
    writeCookie(refreshCookie, "", 0)
  },
})

export type TokenStore = ReturnType<typeof createTokenStore>

/** Admin staff session: browser-session cookies, so closing the browser signs staff out */
export const session = createTokenStore(ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE, null)

/** Customer/artisan tokens alone; `accountSession.clear` also removes the role cookies */
export const accountTokens = createTokenStore(ACCOUNT_ACCESS_COOKIE, ACCOUNT_REFRESH_COOKIE, MAX_AGE_SECONDS)

/** Customer/artisan session */
export const accountSession = {
  ...accountTokens,

  /** Store the tokens plus what the route guard needs to route this role */
  start: (tokens: SessionTokens, { role, name, onboarded, canAdd }: AccountProfile) => {
    accountTokens.save(tokens)
    writeCookie(ACCOUNT_ROLE_COOKIE, role, MAX_AGE_SECONDS)
    writeCookie(ACCOUNT_NAME_COOKIE, name, MAX_AGE_SECONDS)
    writeCookie(ACCOUNT_ONBOARDED_COOKIE, onboarded ? "1" : "0", MAX_AGE_SECONDS)
    writeCookie(ACCOUNT_CAN_ADD_COOKIE, canAdd ?? "", canAdd ? MAX_AGE_SECONDS : 0)
    try {
      window.localStorage.setItem(SIDE_CHANGED_KEY, `${role} ${Date.now()}`)
    } catch {
      // Storage blocked: other tabs notice when they're next shown
    }
  },

  /** Null when signed out or the cookies were tampered with */
  getProfile: (): AccountProfile | null => {
    const role = readCookie(ACCOUNT_ROLE_COOKIE)
    const canAdd = readCookie(ACCOUNT_CAN_ADD_COOKIE)
    if (!accountTokens.getAccessToken() || !isAccountRole(role)) return null
    return {
      role,
      name: readCookie(ACCOUNT_NAME_COOKIE) ?? "",
      onboarded: readCookie(ACCOUNT_ONBOARDED_COOKIE) === "1",
      canAdd: isAccountRole(canAdd) ? canAdd : null,
    }
  },

  /** The side last opened in this browser, kept while the session is locked */
  getSide: (): AccountRole | null => {
    const role = readCookie(ACCOUNT_ROLE_COOKIE)
    return isAccountRole(role) ? role : null
  },

  /** Keeps the name in the header current after the profile changes */
  setName: (name: string) => writeCookie(ACCOUNT_NAME_COOKIE, name, MAX_AGE_SECONDS),

  /** Lets the route guard into the artisan dashboard once onboarding is done */
  markOnboarded: () => writeCookie(ACCOUNT_ONBOARDED_COOKIE, "1", MAX_AGE_SECONDS),

  clear: () => {
    accountTokens.clear()
    for (const name of [ACCOUNT_ROLE_COOKIE, ACCOUNT_NAME_COOKIE, ACCOUNT_ONBOARDED_COOKIE, ACCOUNT_CAN_ADD_COOKIE]) writeCookie(name, "", 0)
  },
}
