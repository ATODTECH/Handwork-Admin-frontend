"use client"

import { useEffect, useRef, useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { LockKeyhole } from "lucide-react"
import FormField from "@/components/form/form-field"
import PasswordField from "@/components/form/password-field"
import SubmitButton from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { IDLE_LIMIT_MS, lastActivity, recordActivity, sessionLock, WARNING_MS, type SessionScope } from "@/lib/auth/idle"
import { useAdminSignOut } from "@/hooks/admin/use-admin-auth"
import { useSignOut } from "@/hooks/site/use-auth"
import { accountSession, accountTokens, isAccountRole, session, type SessionTokens, type TokenStore } from "@/lib/auth/session"
import { revokeRefreshToken } from "@/lib/http/client"
import { ApiError, isApiError } from "@/lib/http/errors"
import { sidesService } from "@/services/account/sides"
import { adminAuthService } from "@/services/admin/auth"
import { siteAuthService } from "@/services/site/auth"
import type { LoginType } from "@/types/site/auth"

type Phase = "active" | "warning" | "locked"
type Identity = { email: string | null; id: string | null }

/** What counts as the person using the page (background polling doesn't) */
const ACTIVITY_EVENTS = ["pointerdown", "pointermove", "keydown", "wheel", "scroll", "touchstart"] as const
/** Write the shared timestamp at most this often */
const ACTIVITY_WRITE_MS = 5_000

const formatLimit = (ms: number) => {
  const minutes = Math.round(ms / 60_000)
  if (minutes % 60) return `${minutes} minutes`
  const hours = minutes / 60
  return hours === 1 ? "1 hour" : `${hours} hours`
}

interface SessionTimeoutProps {
  scope: SessionScope
  tokens: TokenStore
  /** Signs in again with the same account; resolves to the new tokens */
  reauthenticate: (credentials: LoginType) => Promise<SessionTokens & { id?: string | number }>
  /** Ends the session and leaves the signed-in area */
  onSignOut: () => void
}

/**
 * Idle timeout for a signed-in area: a "Still there?" countdown a minute before the limit, then a lock screen
 * that asks for the password and keeps the page as it was. Activity in any tab counts for all of them.
 */
const SessionTimeout = ({ scope, tokens, reauthenticate, onSignOut }: SessionTimeoutProps) => {
  const queryClient = useQueryClient()
  const [phase, setPhaseState] = useState<Phase>("active")
  const [secondsLeft, setSecondsLeft] = useState(WARNING_MS / 1000)
  const phaseRef = useRef<Phase>("active")
  // Who is signed in, kept from the last tick that had a token: the tokens are gone once the session locks
  const identity = useRef<Identity>({ email: null, id: null })
  // The same, frozen when the session locks, for the lock screen
  const [lockedAs, setLockedAs] = useState<Identity>({ email: null, id: null })

  const setPhase = (next: Phase) => {
    phaseRef.current = next
    setPhaseState(next)
  }

  // Latest callbacks for the interval without restarting it
  const handlers = useRef({ onSignOut, queryClient })
  useEffect(() => {
    handlers.current = { onSignOut, queryClient }
  })

  useEffect(() => {
    // Already signed in before idle tracking existed: start counting from now
    if (!lastActivity(scope)) recordActivity(scope)
    // Remounted while locked (the cleanup below lifted the lock): keep the API client quiet
    if (phaseRef.current === "locked") sessionLock.lock(scope)

    let lastWrite = 0
    const onActivity = () => {
      // Once the warning is up, only its button (or activity in another tab) keeps the session going
      if (phaseRef.current !== "active") return
      const now = Date.now()
      if (now - lastWrite < ACTIVITY_WRITE_MS) return
      lastWrite = now
      recordActivity(scope)
    }

    const unlockHere = () => {
      sessionLock.unlock(scope)
      setPhase("active")
      void handlers.current.queryClient.invalidateQueries()
    }

    const lock = () => {
      if (tokens.getRefreshToken()) void revokeRefreshToken(tokens)
      tokens.clear()
      sessionLock.lock(scope)
      void handlers.current.queryClient.cancelQueries()
      setLockedAs(identity.current)
      setPhase("locked")
    }

    const tick = () => {
      const left = IDLE_LIMIT_MS[scope] - (Date.now() - (lastActivity(scope) ?? Date.now()))
      const hasToken = !!tokens.getAccessToken()
      if (hasToken) identity.current = { email: tokens.getEmail(), id: tokens.getUserId() }

      if (phaseRef.current === "locked") {
        // Signed back in from another tab
        if (hasToken && left > WARNING_MS) unlockHere()
        return
      }
      if (left <= 0) return lock()
      // Signed out from another tab
      if (!hasToken) return handlers.current.onSignOut()

      if (left <= WARNING_MS) {
        setSecondsLeft(Math.max(1, Math.ceil(left / 1000)))
        if (phaseRef.current !== "warning") setPhase("warning")
      } else if (phaseRef.current === "warning") {
        setPhase("active")
      }
    }

    for (const event of ACTIVITY_EVENTS) window.addEventListener(event, onActivity, { passive: true })
    // Background tabs throttle timers: check as soon as the tab is shown again
    document.addEventListener("visibilitychange", tick)
    tick()
    const interval = window.setInterval(tick, 1000)

    return () => {
      for (const event of ACTIVITY_EVENTS) window.removeEventListener(event, onActivity)
      document.removeEventListener("visibilitychange", tick)
      window.clearInterval(interval)
      sessionLock.unlock(scope)
    }
  }, [scope, tokens])

  const staySignedIn = () => {
    recordActivity(scope)
    setPhase("active")
  }

  const signOut = () => {
    sessionLock.unlock(scope)
    onSignOut()
  }

  const onUnlocked = () => {
    sessionLock.unlock(scope)
    setPhase("active")
    void queryClient.invalidateQueries()
  }

  return (
    <>
      <WarningDialog open={phase === "warning"} secondsLeft={secondsLeft} onStay={staySignedIn} onSignOut={signOut} />
      <LockDialog
        open={phase === "locked"}
        scope={scope}
        tokens={tokens}
        identity={lockedAs}
        reauthenticate={reauthenticate}
        onUnlocked={onUnlocked}
        onSignOut={signOut}
      />
    </>
  )
}

// ---------------------------------------------------------------------------
// Stage 1: the countdown
// ---------------------------------------------------------------------------

const RING_RADIUS = 34
const RING_LENGTH = 2 * Math.PI * RING_RADIUS

/** Orange ring that empties as the last minute runs out */
const CountdownRing = ({ secondsLeft }: { secondsLeft: number }) => {
  const total = WARNING_MS / 1000
  return (
    <div className="relative size-20">
      <svg viewBox="0 0 80 80" className="size-20 -rotate-90" aria-hidden="true">
        <circle cx="40" cy="40" r={RING_RADIUS} fill="none" strokeWidth="6" className="stroke-primary/15" />
        <circle
          cx="40"
          cy="40"
          r={RING_RADIUS}
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          className="stroke-primary transition-[stroke-dashoffset] duration-1000 ease-linear"
          strokeDasharray={RING_LENGTH}
          strokeDashoffset={RING_LENGTH * (1 - secondsLeft / total)}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold text-secondary-blue tabular-nums">
        0:{String(secondsLeft).padStart(2, "0")}
      </span>
    </div>
  )
}

const WarningDialog = ({ open, secondsLeft, onStay, onSignOut }: { open: boolean; secondsLeft: number; onStay: () => void; onSignOut: () => void }) => (
  // Closing it some other way (Escape, a click outside) is not an answer: it stays until a button is used
  <Dialog open={open} onOpenChange={() => undefined} disablePointerDismissal>
    <DialogContent showCloseButton={false} className="gap-0 rounded-2xl p-0 font-site sm:max-w-[400px]">
      <DialogHeader className="items-center gap-3 px-6 pt-7 pb-6 text-center">
        <CountdownRing secondsLeft={secondsLeft} />
        <DialogTitle className="mt-1 text-lg font-semibold text-secondary-blue">Still there?</DialogTitle>
        <DialogDescription className="text-hw-grey-500">
          You&apos;ve been inactive for a while. To keep your account safe, we&apos;ll sign you out when the timer runs out.
        </DialogDescription>
        <span className="sr-only" aria-live="polite">
          {secondsLeft % 15 === 0 ? `${secondsLeft} seconds left` : ""}
        </span>
      </DialogHeader>
      <DialogFooter className="m-0 grid grid-cols-2 gap-3 border-[#E9EBFB] bg-[#F7F8FF] px-6 py-4">
        <Button variant="outline" size="lg" onClick={onSignOut}>
          Sign Out
        </Button>
        <Button size="lg" onClick={onStay} autoFocus>
          Stay Signed In
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
)

// ---------------------------------------------------------------------------
// Stage 2: the lock screen
// ---------------------------------------------------------------------------

interface LockDialogProps extends Pick<SessionTimeoutProps, "scope" | "tokens" | "reauthenticate" | "onSignOut"> {
  open: boolean
  identity: Identity
  onUnlocked: () => void
}

const LockDialog = ({ open, scope, tokens, identity, reauthenticate, onUnlocked, onSignOut }: LockDialogProps) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [touched, setTouched] = useState(false)
  const knownEmail = identity.email

  const unlock = useMutation({
    mutationFn: async (credentials: LoginType) => {
      const data = await reauthenticate(credentials)
      // Only the account that was signed in may pick this page back up
      if (identity.id && data.id !== undefined && String(data.id) !== identity.id) {
        throw new ApiError("That's a different account. Sign out to switch accounts.", { status: 403 })
      }
      return data
    },
    onSuccess: (data) => {
      recordActivity(scope)
      tokens.save({ access: data.access, refresh: data.refresh })
      setPassword("")
      setTouched(false)
      onUnlocked()
    },
  })

  const passwordError = password ? undefined : "Enter your password"
  const emailError = knownEmail || email.trim() ? undefined : "Enter your email"
  const requestError = unlock.error
    ? isApiError(unlock.error) && unlock.error.status === 401
      ? "That password isn't right. Try again."
      : unlock.error.message
    : undefined

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setTouched(true)
    if (passwordError || emailError) return
    unlock.mutate({ email: knownEmail ?? email.trim(), password })
  }

  return (
    <Dialog open={open} onOpenChange={() => undefined} disablePointerDismissal>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-secondary-blue/60 backdrop-blur-md supports-backdrop-filter:backdrop-blur-md"
        className="gap-0 overflow-hidden rounded-2xl p-0 font-site sm:max-w-[420px]"
      >
        <form onSubmit={submit} noValidate>
          <DialogHeader className="items-center gap-3 bg-secondary-blue px-6 pt-7 pb-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15">
              <LockKeyhole className="size-6 text-primary" aria-hidden="true" />
            </span>
            <DialogTitle className="text-lg font-semibold text-white">Your session timed out</DialogTitle>
            <DialogDescription className="text-[#C3C9E6]">
              We locked it after {formatLimit(IDLE_LIMIT_MS[scope])} without activity. Enter your password to pick up where you left off.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4 px-6 py-6">
            {knownEmail ? (
              <div className="flex items-center gap-3 rounded-xl bg-[#F3F5FF] px-3 py-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary-blue text-xs font-semibold text-white uppercase">
                  {knownEmail.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-hw-grey-500">Signed in as</p>
                  <p className="truncate text-sm font-medium text-secondary-blue">{knownEmail}</p>
                </div>
                {/* Lets password managers fill the right account */}
                <input type="email" name="username" autoComplete="username" value={knownEmail} readOnly hidden />
              </div>
            ) : (
              <FormField
                name="session-email"
                label="Email"
                type="email"
                autoComplete="username"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                error={emailError}
                touched={touched}
                disabled={unlock.isPending}
              />
            )}

            <PasswordField
              name="session-password"
              label="Password"
              autoComplete="current-password"
              autoFocus
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                unlock.reset()
              }}
              error={passwordError ?? requestError}
              touched={touched || !!requestError}
              disabled={unlock.isPending}
            />
          </div>

          <DialogFooter className="m-0 grid grid-cols-2 gap-3 border-[#E9EBFB] bg-[#F7F8FF] px-6 py-4">
            <Button type="button" variant="outline" size="lg" onClick={onSignOut} disabled={unlock.isPending}>
              Sign Out
            </Button>
            <SubmitButton pending={unlock.isPending} pendingText="Checking…">
              Continue
            </SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default SessionTimeout

// ---------------------------------------------------------------------------
// The two signed-in areas
// ---------------------------------------------------------------------------

/** Staff console: 30 minutes, and only staff accounts can unlock it */
export const AdminSessionTimeout = () => {
  const signOut = useAdminSignOut()
  return <SessionTimeout scope="admin" tokens={session} reauthenticate={adminAuthService.signIn} onSignOut={signOut} />
}

const reauthenticateAccount = async (credentials: LoginType) => {
  const data = await siteAuthService.signIn(credentials)
  if (!isAccountRole(data.role)) throw new ApiError("This account can't sign in here.", { status: 403 })
  // Signing in opens the side last used, maybe on another device: pick this page back up on its own side
  const side = accountSession.getSide()
  return side && side !== data.role && data.sides?.includes(side) ? sidesService.switchWith(data.access, side) : data
}

/** Customer and artisan dashboards */
export const AccountSessionTimeout = () => {
  const signOut = useSignOut()
  return <SessionTimeout scope="account" tokens={accountTokens} reauthenticate={reauthenticateAccount} onSignOut={signOut} />
}
