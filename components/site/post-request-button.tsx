"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { useAccountProfile } from "@/hooks/site/use-auth"
import { authDialog } from "@/hooks/site/use-auth-dialog"
import { ACCOUNT_ROUTES } from "@/lib/routes"

/** Signed in: straight to the request form. Signed out: the login dialog, which lands on the form afterwards */
export const PostRequestCta = ({ label = "Post a request", className }: { label?: string, className?: string }) => {
  const profile = useAccountProfile()
  const classes = cn("h-12 rounded-lg px-6 text-base", className)
  const content = (
    <>
      {label}
      <ArrowRight data-icon="inline-end" />
    </>
  )

  return profile ? (
    <Button size="lg" className={classes} render={<Link href={ACCOUNT_ROUTES.customerNewRequest} />} nativeButton={false}>
      {content}
    </Button>
  ) : (
    <Button size="lg" className={classes} onClick={() => authDialog.login({ next: ACCOUNT_ROUTES.customerNewRequest })}>
      {content}
    </Button>
  )
}
