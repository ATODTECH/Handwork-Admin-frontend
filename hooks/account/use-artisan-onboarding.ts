import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { accountSession } from "@/lib/auth/session"
import { queryKeys } from "@/lib/query/keys"
import {
  artisanProfileQuery,
  banksQuery,
  saveBankDetailsMutation,
  saveIdentityMutation,
  saveLocationMutation,
  saveSkillMutation,
  serviceOptionsQuery,
  updateSkillMutation,
} from "@/services/account/artisan-onboarding"
import type { ArtisanProfile } from "@/types/account/artisan"

export type OnboardingStepId = "identity" | "location" | "services" | "payout"

/** In the order the artisan completes them (the mobile app asks for the location at sign-up instead) */
export const ONBOARDING_STEP_IDS: OnboardingStepId[] = ["identity", "location", "services", "payout"]

/** Customers search by city and state, and staff can't approve an artisan without them */
export const hasLocation = ({ address, state, city }: ArtisanProfile) => !!(address && state && city)

/** Which steps the API already has, read from the artisan's own record */
export const getCompletedSteps = (profile: ArtisanProfile): Record<OnboardingStepId, boolean> => ({
  identity: !!(profile.nin && profile.document),
  location: hasLocation(profile),
  services: !!profile.skill,
  payout: profile.onboardingComplete,
})

const useUserId = () => {
  // Cookie read: stable for the session, and onboarding is client-only
  const id = typeof document === "undefined" ? null : accountSession.getUserId()
  return id ?? ""
}

/** The artisan's record plus where they are in onboarding */
export const useOnboardingProgress = () => {
  const userId = useUserId()
  const query = useQuery({ ...artisanProfileQuery(userId), enabled: !!userId })
  const completed = query.data ? getCompletedSteps(query.data) : null
  const current = completed ? (ONBOARDING_STEP_IDS.find((id) => !completed[id]) ?? null) : null
  const completedCount = completed ? ONBOARDING_STEP_IDS.filter((id) => completed[id]).length : 0

  return { ...query, isPending: query.isPending || !userId, completed, current, completedCount }
}

/** Onboarded and approved by staff: until then most artisan pages are locked */
export const useArtisanApproved = () => {
  const { data: profile } = useOnboardingProgress()
  return !!profile?.onboardingComplete && profile.verification_status === "APPROVED"
}

export const useServiceOptions = () => useQuery(serviceOptionsQuery())

export const useBanks = () => useQuery(banksQuery())

/** Refetch the profile so the stepper moves on to the next step */
const useRefreshProfile = () => {
  const queryClient = useQueryClient()
  const userId = useUserId()
  return () => queryClient.invalidateQueries({ queryKey: queryKeys.account.artisanProfile(userId) })
}

export const useSaveIdentity = () => {
  const userId = useUserId()
  const refreshProfile = useRefreshProfile()

  return useMutation({
    ...saveIdentityMutation(userId),
    meta: { silentError: true },
    onSuccess: async () => {
      await refreshProfile()
      toast.success("ID details saved")
    },
  })
}

export const useSaveLocation = () => {
  const userId = useUserId()
  const refreshProfile = useRefreshProfile()

  return useMutation({
    ...saveLocationMutation(userId),
    meta: { silentError: true },
    onSuccess: async () => {
      await refreshProfile()
      toast.success("Location saved")
    },
  })
}

export const useSaveSkill = () => {
  const refreshProfile = useRefreshProfile()

  return useMutation({
    ...saveSkillMutation(),
    meta: { silentError: true },
    onSuccess: async () => {
      await refreshProfile()
      toast.success("Services added")
    },
  })
}

/** Editing services after onboarding, from Profile & settings; the form shows any errors itself */
export const useUpdateSkill = () => {
  const queryClient = useQueryClient()
  const refreshProfile = useRefreshProfile()

  return useMutation({
    ...updateSkillMutation(),
    meta: { silentError: true },
    onSuccess: () =>
      Promise.all([refreshProfile(), queryClient.invalidateQueries({ queryKey: queryKeys.account.profile() })]),
  })
}

/** The last step: the API marks onboarding complete, and the onboarding page then opens the dashboard */
export const useSaveBankDetails = () => {
  const refreshProfile = useRefreshProfile()

  return useMutation({
    ...saveBankDetailsMutation(),
    meta: { silentError: true },
    onSuccess: async () => {
      await refreshProfile()
      toast.success("You're all set! Customers can now find and book you.")
    },
  })
}
