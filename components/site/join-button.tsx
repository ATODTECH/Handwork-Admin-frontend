"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { useAccountProfile } from "@/hooks/site/use-auth"
import { authDialog } from "@/hooks/site/use-auth-dialog"
import { ACCOUNT_ROUTES, accountArea } from "@/lib/routes"
import type { AccountRole } from "@/lib/auth/session"

interface JoinButtonProps {
  role: AccountRole
  label: string
  /** Shown to someone already signed in; leave out to hide the button for them */
  signedInLabel?: string
  className?: string
}

/** Opens sign-up for the given role, or takes a signed-in visitor to their dashboard */
export const JoinButton = ({ role, label, signedInLabel, className }: JoinButtonProps) => {
  const profile = useAccountProfile()
  const classes = cn("h-12 rounded-lg px-6 text-base", className)

  // Signed in with only the other side: their dashboard asks before adding this one
  if (profile?.canAdd === role) {
    return (
      <Button size="lg" className={classes} render={<Link href={accountArea(role)} prefetch={false} />} nativeButton={false}>
        {label}
        <ArrowRight data-icon="inline-end" />
      </Button>
    )
  }

  if (profile) {
    if (!signedInLabel) return null
    return (
      <Button size="lg" className={classes} render={<Link href={ACCOUNT_ROUTES.dashboard} />} nativeButton={false}>
        {signedInLabel}
        <ArrowRight data-icon="inline-end" />
      </Button>
    )
  }

  return (
    <Button size="lg" className={classes} onClick={() => authDialog.register(role)}>
      {label}
      <ArrowRight data-icon="inline-end" />
    </Button>
  )
}
