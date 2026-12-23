"use client"

import { useMemo } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { BookOpen, Compass, LifeBuoy, Map } from "lucide-react"
import ProductTour, { startProductTour, tourHref } from "@/components/account/product-tour"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useStaffMe } from "@/hooks/admin/use-staff"
import { ADMIN_CONSOLE_TOUR_ID, adminConsoleTour, adminPageTourFor } from "@/lib/admin-tours"
import { ROUTES } from "@/lib/routes"
import { adminTourStore } from "@/services/admin/tours"

/** Settings' Guides tab, where every admin tour can be replayed */
export const GUIDES_HREF = `${ROUTES.settings}?tab=guides`

/** Starts a tour here if it belongs to this page, otherwise opens its page and starts it there */
export const useStartAdminTour = () => {
  const pathname = usePathname()
  const router = useRouter()
  return (id: string, path: string) => (pathname === path ? startProductTour(id) : router.push(tourHref(path, id)))
}

/**
 * The console tour (starts on its own on a new staff member's first visit to the Dashboard) and the tour of the
 * page being shown (starts on the first visit to that page). Both wait for the staff member's role, which changes the text.
 */
export const AdminTours = () => {
  const pathname = usePathname()
  const { data: me } = useStaffMe()
  const isAdmin = me?.role === "ADMIN"
  const page = adminPageTourFor(pathname)
  const consoleSteps = useMemo(() => adminConsoleTour(isAdmin), [isAdmin])
  const pageSteps = useMemo(() => page?.steps(isAdmin) ?? [], [page, isAdmin])

  return (
    <>
      <ProductTour id={ADMIN_CONSOLE_TOUR_ID} steps={consoleSteps} autoStartPath={ROUTES.dashboard} enabled={Boolean(me)} store={adminTourStore} wide />
      {page && (
        <ProductTour
          key={page.id}
          id={page.id}
          steps={pageSteps}
          autoStartPath={page.path}
          // The console tour already covers the Dashboard on a first visit
          autoStart={page.path !== ROUTES.dashboard}
          enabled={Boolean(me)}
          store={adminTourStore}
          wide
        />
      )}
    </>
  )
}

/** "Guide" in the header: replay this page's tour or the whole console tour, or see every guide */
export const AdminGuideMenu = () => {
  const pathname = usePathname()
  const startTour = useStartAdminTour()
  const page = adminPageTourFor(pathname)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" className="h-9 gap-1.5 rounded-full" data-tour="admin-guide" />}>
        <LifeBuoy className="size-4" />
        <span className="hidden sm:inline">Guide</span>
        <span className="sr-only sm:hidden">Guide</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-xs font-normal text-hw-grey-500">New here, or need a reminder?</DropdownMenuLabel>
        </DropdownMenuGroup>
        {page && (
          <DropdownMenuItem onClick={() => startProductTour(page.id)}>
            <Compass />
            Tour This Page
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={() => startTour(ADMIN_CONSOLE_TOUR_ID, ROUTES.dashboard)}>
          <Map />
          Full Console Tour
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href={GUIDES_HREF} />}>
          <BookOpen />
          All Guides
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
