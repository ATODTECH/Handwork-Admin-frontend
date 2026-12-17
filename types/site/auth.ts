
import type { AccountRole } from "@/lib/auth/session"

export interface LoginType {
  email: string
  password: string
}

export interface ResetCodePayload {
  email: string
  code: string
}

export interface ResetPasswordPayload {
  email: string
  password: string
}

export interface OnboardingLevel {
  level_1: boolean
  level_2: boolean
  level_3: boolean
}

/** Response from the API's JWT sign-in (`/signin/client`), after the envelope is unwrapped */
export interface AccountLoginRes {
  id: string
  access: string
  refresh: string
  name: string
  /** The side this session opens on: the one last used */
  role: string
  /** Every side the account has, and the one it can still add (see `types/account/sides`) */
  sides?: AccountRole[]
  can_add?: AccountRole[]
  onboardingComplete: boolean
  /** `[]` when the user has no onboarding record yet */
  onboarding_level: OnboardingLevel | []
}

/** Created user, as returned by `POST /api/user` and `POST /api/artisan` */
export interface AccountRegisterRes {
  id: string
  first_name: string
  last_name: string
  email: string
  role: string
}
