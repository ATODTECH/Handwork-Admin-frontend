"use client"

import Link from "next/link"
import { TriangleAlert } from "lucide-react"
import SectionCard from "@/components/account/section-card"
import VerificationBadge from "@/components/shared/verification-badge"
import { useOnboardingProgress } from "@/hooks/account/use-artisan-onboarding"
import IdentityStep from "./onboarding/identity-step"

/**
 * The fix-it form when staff request changes; re-uploading the ID sends them back for review.
 * "Under review" is the banner every artisan page shows (`review-banner.tsx`).
 */
const VerificationStatus = () => {
  const { data: profile } = useOnboardingProgress()
  if (profile?.verification_status !== "REJECTED") return null

  return (
    <SectionCard
      title="We need a few changes"
      description="Update your details below and we'll review your profile again."
      action={<VerificationBadge status="REJECTED" />}
    >
      <div className="flex flex-col gap-6">
        {profile.verification_note && (
          <p role="alert" className="flex gap-3 rounded-lg bg-[#FFF0EF] px-3 py-2.5 text-sm text-[#C2271D]">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" />
            {profile.verification_note}
          </p>
        )}
        <IdentityStep />
        <p className="text-sm text-hw-grey-700">
          Is it about your services, prices or work photos? Change them in{" "}
          <Link href="/dashboard/artisan/settings" className="font-medium text-hw-primary underline underline-offset-2">
            Profile &amp; settings
          </Link>
          . Saving there also sends your profile back for review.
        </p>
      </div>
    </SectionCard>
  )
}

export default VerificationStatus
