"use client"

import { Suspense } from "react"
import { usePathname } from "next/navigation"
import { AccountSessionTimeout } from "@/components/shared/session-timeout"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import AppSidebar from "./app-sidebar"
import { findActiveNavItem, type DashboardNavGroup } from "./nav"
import NotificationsMenu from "./notifications-menu"
import SideManager from "./side-manager"
import UserMenu from "./user-menu"

interface DashboardShellProps {
  nav: DashboardNavGroup[]
  /** Right of the header; the customer/artisan notifications and account menu by default */
  headerActions?: React.ReactNode
  /** The admin console has its own session, so it signs out differently */
  onSignOut?: () => void
  /** The "Need a hand?" support card in the sidebar */
  showSupport?: boolean
  /** Where the support card's button goes */
  supportHref?: string
  /** Idle timeout for this area's session; the customer/artisan one by default */
  sessionTimeout?: React.ReactNode
  children: React.ReactNode
}

/** Sidebar + sticky header frame shared by the customer, artisan and admin dashboards */
const DashboardShell = ({ nav, headerActions, onSignOut, showSupport, supportHref, sessionTimeout, children }: DashboardShellProps) => {
  const pathname = usePathname()
  const active = findActiveNavItem(pathname, nav)

  return (
    <SidebarProvider className="font-site">
      <AppSidebar nav={nav} onSignOut={onSignOut} showSupport={showSupport} supportHref={supportHref} />
      <SidebarInset className="min-w-0 bg-[#F7F8FF]">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-stretch gap-4 bg-white px-4 sm:h-[70px] sm:px-6 lg:px-8">
          <SidebarTrigger className="-ml-1 self-center text-hw-grey-700 [&_svg]:size-5!" />
          <Separator orientation="vertical" className="h-auto!" />
          <span className="self-center truncate text-sm font-medium text-hw-grey-700">{active?.title ?? "Dashboard"}</span>
          <div className="ml-auto flex items-center gap-2 sm:gap-3" data-tour="header-actions">
            {headerActions ?? (
              <>
                <NotificationsMenu />
                <UserMenu />
              </>
            )}
          </div>
        </header>
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
      </SidebarInset>
      {sessionTimeout ?? (
        <>
          <AccountSessionTimeout />
          <Suspense fallback={null}>
            <SideManager />
          </Suspense>
        </>
      )}
    </SidebarProvider>
  )
}

export default DashboardShell
