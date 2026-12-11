"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Hourglass, TriangleAlert } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useOnboardingProgress } from "@/hooks/account/use-artisan-onboarding"
import { ACCOUNT_ROUTES } from "@/lib/routes"

/**
 * Top of every artisan page until staff approve them, so a locked page never looks broken.
 * Hidden during onboarding and once approved. The fix-it form for "changes requested" lives on the Overview.
 */
const ReviewBanner = () => {
  const pathname = usePathname()
  const { data: profile } = useOnboardingProgress()

  if (!profile?.onboardingComplete || pathname.startsWith(ACCOUNT_ROUTES.artisanOnboarding)) return null

  if (profile.verification_status === "PENDING") {
    return (
      <Alert variant="warning">
        <Hourglass />
        <AlertTitle className="line-clamp-none">Your account is under review</AlertTitle>
        <AlertDescription>
          <p>
            Thanks for joining Handwork Expert! Our team is checking your details. We&apos;ll notify you once you&apos;re
            approved; until then, you can&apos;t find work or be booked.
          </p>
        </AlertDescription>
      </Alert>
    )
  }

  if (profile.verification_status === "REJECTED") {
    const onOverview = pathname === ACCOUNT_ROUTES.artisanHome
    return (
      <Alert variant="destructive" className="border-[#F5C2BE] bg-[#FFF0EF]">
        <TriangleAlert />
        <AlertTitle className="line-clamp-none">We need a few changes before we can approve you</AlertTitle>
        <AlertDescription>
          <p>
            {onOverview ? (
              "See what to update below, and we'll review your account again."
            ) : (
              <>
                <Link href={ACCOUNT_ROUTES.artisanHome} className="font-medium underline underline-offset-2">
                  See what to update
                </Link>{" "}
                and we&apos;ll review your account again.
              </>
            )}
          </p>
        </AlertDescription>
      </Alert>
    )
  }

  return null
}

export default ReviewBanner
