import { useSyncExternalStore } from "react"
import type { AccountRole } from "@/lib/auth/session"

export interface AuthDialogState {
  /** Which dialog is open, if any */
  open: "login" | "register" | null
  /** Who the register dialog signs up */
  role: AccountRole
  /** Where to land after signing in or registering, if it's in the new account's own area */
  next: string | null
}

const CLOSED: AuthDialogState = { open: null, role: "USER", next: null }

let state = CLOSED
const listeners = new Set<() => void>()

const set = (next: AuthDialogState) => {
  state = next
  listeners.forEach((listener) => listener())
}

/** Open the site's sign-in or sign-up dialog from anywhere on the public site (the top bar renders it) */
export const authDialog = {
  login: (options?: { next?: string }) => set({ open: "login", role: state.role, next: options?.next ?? null }),
  register: (role: AccountRole, options?: { next?: string }) => set({ open: "register", role, next: options?.next ?? null }),
  /** Move between the two dialogs, keeping where to land afterwards */
  switchTo: (open: "login" | "register", role: AccountRole = state.role, next = state.next) => set({ open, role, next }),
  close: () => set(CLOSED),
  /** Where the open dialog should send the user after signing in */
  next: () => state.next,
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const useAuthDialog = () => useSyncExternalStore(subscribe, () => state, () => CLOSED)
