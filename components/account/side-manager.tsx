"use client"

import { useEffect, useEffectEvent } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"
import { useAccountSides, useChangeSide } from "@/hooks/account/use-sides"
import { accountSession, SIDE_CHANGED_KEY } from "@/lib/auth/session"
import { pageNotice } from "@/lib/page-notice"
import { ACCOUNT_ROUTES } from "@/lib/routes"
import { SIDES, sideOfPath, SWITCH_PARAM } from "@/lib/sides"
import SideDialog from "./side-dialog"

/**
 * Keeps a dashboard page on the side the session is using:
 * - switched in another tab: this one follows, as its requests now belong to the other side
 * - a link to the other side (`?switch=`, from the route guard): offers to switch, or to add that side
 */
const SideManager = () => {
  const router = useRouter()
  const pathname = usePathname()
  const wanted = useSearchParams().get(SWITCH_PARAM)
  const { data, side, other, hasOther, canAddOther } = useAccountSides()
  const { mutate: changeSide } = useChangeSide()

  useEffect(() => {
    // A tick later, so the toaster is ready on a fresh page
    const timer = window.setTimeout(() => {
      const notice = pageNotice.take()
      if (notice) toast.success(notice)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  const followSession = useEffectEvent(() => {
    const current = accountSession.getProfile()
    if (!current || sideOfPath(pathname) === current.role) return
    pageNotice.set(`You're now on your ${SIDES[current.role].name} side.`)
    // Full reload on purpose: drops every cached query belonging to the other side
    window.location.assign(ACCOUNT_ROUTES.dashboard)
  })

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === SIDE_CHANGED_KEY) followSession()
    }
    const onVisible = () => {
      if (document.visibilityState === "visible") followSession()
    }
    window.addEventListener("storage", onStorage)
    document.addEventListener("visibilitychange", onVisible)
    return () => {
      window.removeEventListener("storage", onStorage)
      document.removeEventListener("visibilitychange", onVisible)
    }
  }, [])

  // The API is on another side than this page, e.g. the second side was turned off for this account
  const apiSide = data && side && data.side !== side ? (data.sides.includes(side) ? side : data.side) : null
  useEffect(() => {
    if (apiSide) changeSide({ side: apiSide })
  }, [apiSide, changeSide])

  if (!wanted || !other || sideOfPath(wanted) !== other || !(hasOther || canAddOther)) return null

  return (
    <SideDialog
      open
      onOpenChange={(open) => !open && router.replace(pathname)}
      side={other}
      mode={hasOther ? "switch" : "add"}
      next={wanted}
    />
  )
}

export default SideManager
