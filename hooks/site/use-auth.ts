import { useSyncExternalStore } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { accountSession, accountTokens, isAccountRole, type AccountProfile, type AccountRole } from "@/lib/auth/session"
import { recordActivity } from "@/lib/auth/idle"
import { revokeRefreshToken } from "@/lib/http/client"
import { ApiError, isApiError } from "@/lib/http/errors"
import { accountArea, accountHome } from "@/lib/routes"
import { sideOfPath, SWITCH_PARAM } from "@/lib/sides"
import { mutationKeys } from "@/lib/query/keys"
import { siteAuthService, siteSignInMutation } from "@/services/site/auth"
import type { AccountLoginRes, LoginType } from "@/types/site/auth"
import type { RegisterType } from "@/types/site/register"
import { authDialog } from "./use-auth-dialog"

/**
 * Only follow `?next=` (or the dialog's destination) into a dashboard (prevents open redirects). For a page on the
 * account's other side, this side's home opens and offers to switch
 */
const getRedirectTarget = (role: AccountRole, onboarded: boolean, wanted?: string) => {
  const home = accountHome(role, onboarded)
  const next = wanted ?? authDialog.next() ?? new URLSearchParams(window.location.search).get("next")
  const side = sideOfPath(next)
  if (!next || !side) return home
  if (side !== role) return `${home}?${SWITCH_PARAM}=${encodeURIComponent(next)}`
  // An artisan mid-onboarding always resumes onboarding first
  return home === accountArea(role) ? next : home
}

type AccountSignIn = AccountLoginRes & { role: AccountRole }

/** Sign in, rejecting accounts that have no customer/artisan role (so the form shows the error) */
const signInAccount = async (credentials: LoginType): Promise<AccountSignIn> => {
  const data = await siteAuthService.signIn(credentials)
  if (!isAccountRole(data.role)) throw new ApiError("This account can't sign in here.", { status: 403 })
  return data as AccountSignIn
}

/** Store the session from signing in, or from adding or switching sides */
export const openSession = (data: AccountLoginRes) => {
  const { role } = data
  if (!isAccountRole(role)) throw new ApiError("This account can't sign in here.", { status: 403 })
  const onboarded = role === "USER" || data.onboardingComplete
  accountSession.start(data, { role, name: data.name?.trim() ?? "", onboarded, canAdd: data.can_add?.[0] })
  recordActivity("account")
  notifyProfileChange()
  return { role, onboarded }
}

/** Open the session from a sign-in response; returns where the user should go next */
const startSession = (data: AccountSignIn, wanted?: string) => {
  const { role, onboarded } = openSession(data)
  const target = getRedirectTarget(role, onboarded, wanted)
  authDialog.close()
  return target
}

export const useSiteSignIn = () => {
  const router = useRouter()

  return useMutation({
    ...siteSignInMutation(),
    mutationFn: signInAccount,
    onSuccess: (data) => {
      const target = startSession(data)
      const name = data.name?.trim()
      toast.success(name ? `Welcome back, ${name}!` : "Welcome back!")
      router.replace(target)
    },
  })
}

/** The account has this side, or could add it */
const couldUse = ({ role, sides, can_add }: AccountSignIn, side: AccountRole) =>
  role === side || !!sides?.includes(side) || !!can_add?.includes(side)

/**
 * Create the account, then sign in with the same credentials.
 * Resolves to the sign-in, or null when the account was created but signing in failed.
 */
const registerAndSignIn = async (payload: RegisterType): Promise<AccountSignIn | null> => {
  const credentials: LoginType = { email: payload.email, password: payload.password }
  try {
    await siteAuthService.register(payload)
  } catch (error) {
    // A timed-out attempt (or an earlier try) may already have created this account:
    // if these credentials sign in, carry on instead of showing "already exists". Someone with only the other side
    // is signed in too, and their dashboard then asks whether to add this one
    const mayExist = isApiError(error) && (error.timedOut || !!error.fieldErrors.email)
    if (!mayExist) throw error
    const existing = await signInAccount(credentials).catch(() => null)
    if (!existing || !couldUse(existing, payload.role)) throw error
    return existing
  }
  return signInAccount(credentials).catch(() => null)
}

/** Creates the account, then signs straight in */
export const useRegister = () => {
  const router = useRouter()

  return useMutation({
    mutationKey: mutationKeys.site.register,
    mutationFn: registerAndSignIn,
    onSuccess: (data, { first_name, role }) => {
      if (!data) {
        // Account exists but auto sign-in failed: let them sign in by hand
        toast.success("Your account has been created. Please sign in.")
        router.replace("/login")
        return
      }
      const isOtherSide = data.role !== role
      const target = startSession(data, isOtherSide ? accountArea(role) : undefined)
      toast.success(isOtherSide ? "You already have an account, so we signed you in." : `Welcome to Handwork Expert, ${first_name}!`)
      router.replace(target)
    },
  })
}

export const useSignOut = () => {
  const router = useRouter()
  const queryClient = useQueryClient()

  return () => {
    void revokeRefreshToken(accountTokens)
    accountSession.clear()
    queryClient.clear()
    notifyProfileChange()
    router.replace("/")
  }
}

// ---------------------------------------------------------------------------
// Signed-in profile from the session cookies, safe to read during hydration
// ---------------------------------------------------------------------------

const listeners = new Set<() => void>()
const notifyProfileChange = () => listeners.forEach((listener) => listener())

/** Record in the session that this artisan finished onboarding */
export const markAccountOnboarded = () => {
  accountSession.markOnboarded()
  notifyProfileChange()
}

/** Show the account's new name straight away */
export const markAccountRenamed = (name: string) => {
  accountSession.setName(name)
  notifyProfileChange()
}

let cachedKey = ""
let cachedProfile: AccountProfile | null = null

// useSyncExternalStore needs a stable snapshot between changes
const getProfileSnapshot = () => {
  const profile = accountSession.getProfile()
  const key = JSON.stringify(profile)
  if (key !== cachedKey) {
    cachedKey = key
    cachedProfile = profile
  }
  return cachedProfile
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Null on the server and when signed out */
export const useAccountProfile = () => useSyncExternalStore(subscribe, getProfileSnapshot, () => null)
