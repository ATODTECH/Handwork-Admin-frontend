"use client"

import { Fragment } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Headset, LogOut } from "lucide-react"
import { LogoMark, LogoWordmark } from "@/components/logo"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar"
import { useSignOut } from "@/hooks/site/use-auth"
import { isNavItemActive, type DashboardNavGroup } from "./nav"

// `!`: this project's `cn` doesn't merge Tailwind classes, so beat the default colours outright
const navButtonClass =
  "h-11 gap-3 px-3 text-white/65 [&_svg]:size-5! data-active:bg-sidebar-primary! data-active:font-normal! data-active:text-sidebar-primary-foreground! group-data-[collapsible=icon]:p-2! group-data-[collapsible=icon]:[&_svg]:size-4!"

const groupClass = "px-4 py-1 group-data-[collapsible=icon]:px-2"

/** The small orange tab at the sidebar's edge beside the active item */
const activeMarker =
  "before:absolute before:inset-y-0 before:-left-5.25 before:hidden before:w-2 before:rounded-sm before:bg-sidebar-primary has-data-active:before:block group-data-[collapsible=icon]:before:hidden!"

interface AppSidebarProps {
  nav: DashboardNavGroup[]
  /** Defaults to signing out of the customer/artisan account */
  onSignOut?: () => void
  showSupport?: boolean
  /** Where "Contact support" goes: the dashboard's Help & support page */
  supportHref?: string
}

const AppSidebar = ({ nav, onSignOut, showSupport = true, supportHref = "/contact" }: AppSidebarProps) => {
  const pathname = usePathname()
  const signOutOfAccount = useSignOut()
  const signOut = onSignOut ?? signOutOfAccount
  const { isMobile, setOpenMobile } = useSidebar()
  // On mobile the sidebar is a sheet: close it once a link is followed
  const closeOnMobile = () => isMobile && setOpenMobile(false)

  return (
    <Sidebar collapsible="icon">
      {/* On mobile the sidebar renders in a portal, outside the shell's font: re-apply it without affecting layout */}
      <div className="contents font-site">
        <SidebarHeader className="px-3 pt-5 pb-3 group-data-[collapsible=icon]:px-1">
          <Link href="/" className="flex items-center gap-2 overflow-hidden group-data-[collapsible=icon]:justify-center" aria-label="Handwork Expert home">
            <LogoWordmark className="h-9 text-white group-data-[collapsible=icon]:hidden" />
            <LogoMark className="hidden h-6 text-white group-data-[collapsible=icon]:block" />
          </Link>
        </SidebarHeader>

        <SidebarContent className="gap-0">
          {nav.map((group, index) => (
            <Fragment key={group.label ?? index}>
              {index > 0 && <SidebarSeparator className="mx-0 my-2" />}
              <SidebarGroup className={groupClass}>
                {group.label && (
                  <SidebarGroupLabel className="mb-1 px-3 text-xs font-medium tracking-wide text-white/80 uppercase">{group.label}</SidebarGroupLabel>
                )}
                <SidebarGroupContent>
                  <SidebarMenu className="gap-1">
                    {group.items.map((item) => (
                      <SidebarMenuItem key={item.title} className={activeMarker} data-tour-nav={item.href}>
                        <SidebarMenuButton
                          size="lg"
                          tooltip={item.title}
                          isActive={!item.soon && isNavItemActive(pathname, item)}
                          aria-disabled={item.soon}
                          className={navButtonClass}
                          render={item.soon ? undefined : <Link href={item.href} onClick={closeOnMobile} />}
                        >
                          <item.icon />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                        {!item.soon && !!item.badge && (
                          <SidebarMenuBadge className="top-3! rounded-full bg-hw-primary px-1.5 text-[11px] font-semibold text-white tabular-nums">
                            <span className="sr-only">{item.badgeLabel ?? "Unread"}: </span>
                            {item.badge > 99 ? "99+" : item.badge}
                          </SidebarMenuBadge>
                        )}
                        {item.soon && (
                          <SidebarMenuBadge className="top-3! rounded-full bg-white/10 px-2 text-[10px] text-white/70">Soon</SidebarMenuBadge>
                        )}
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </Fragment>
          ))}
          <SidebarSeparator className="mx-0 my-2" />
          <SidebarGroup className={groupClass}>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip="Sign out" onClick={signOut} className={navButtonClass}>
                  <LogOut />
                  <span>Sign out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        {/* Hidden on short screens, where it would squeeze the menu; the menu has its own Help & support link */}
        {showSupport && (
          <SidebarFooter className="p-3">
            <div className="relative overflow-hidden rounded-xl bg-white/6 p-4 ring-1 ring-white/10 group-data-[collapsible=icon]:hidden [@media(max-height:860px)]:hidden">
              <div className="absolute -top-6 -right-6 size-20 rounded-full bg-hw-primary/25 blur-2xl" />
              <span className="mb-3 flex size-9 items-center justify-center rounded-lg bg-hw-primary text-white">
                <Headset className="size-4" />
              </span>
              <p className="text-sm font-semibold text-white">Need a hand?</p>
              <p className="mt-1 text-xs leading-relaxed text-white/60">Our support team is here 7 days a week.</p>
              <Button
                size="sm"
                variant="secondary"
                className="mt-3 w-full bg-white text-secondary-blue hover:bg-white/90"
                render={<Link href={supportHref} onClick={closeOnMobile} />}
                nativeButton={false}
              >
                Contact support
              </Button>
            </div>
          </SidebarFooter>
        )}
      </div>
      <SidebarRail />
    </Sidebar>
  )
}

export default AppSidebar
