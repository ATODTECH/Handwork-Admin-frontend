"use client"

import Link from "next/link"
import {
  BanknoteArrowUp,
  BellRing,
  BookOpenCheck,
  ChartColumn,
  ChevronDown,
  ClipboardList,
  Flag,
  Globe,
  Headset,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldCheck,
  UserRoundCheck,
  Users,
  Wallet,
  Wrench,
} from "lucide-react"
import DashboardShell from "@/components/account/dashboard-shell"
import { AdminGuideMenu, AdminTours } from "@/components/admin/admin-tours"
import type { DashboardNavGroup } from "@/components/account/nav"
import { AdminSessionTimeout } from "@/components/shared/session-timeout"
import { UseAvatar } from "@/components/shared/use-avatar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
import { useAdvanceCounts } from "@/hooks/admin/use-advances"
import { useAdminSignOut } from "@/hooks/admin/use-admin-auth"
import { useAdminNotifications } from "@/hooks/admin/use-notifications"
import { useStaffMe } from "@/hooks/admin/use-staff"
import { useAdminSupportCounts } from "@/hooks/admin/use-support"
import { useAdminReportCounts } from "@/hooks/admin/use-reports"
import { ROUTES } from "@/lib/routes"

const adminNav = (openReports: number, waiting: number, supportOpen: number, advancesToRelease: number): DashboardNavGroup[] => [
  {
    label: "Manage",
    items: [
      { title: "Dashboard", href: ROUTES.dashboard, icon: LayoutDashboard },
      { title: "Artisans", href: ROUTES.artisans, icon: UserRoundCheck },
      { title: "Payouts", href: ROUTES.payouts, icon: Wallet },
      { title: "Advances", href: ROUTES.advances, icon: BanknoteArrowUp, badge: advancesToRelease, badgeLabel: "Ready to Release" },
      { title: "User Management", href: ROUTES.users, icon: Users },
      { title: "Requests and Offers", href: ROUTES.requests, icon: ClipboardList },
      { title: "Bookings", href: ROUTES.bookings, icon: BookOpenCheck },
      { title: "Services", href: ROUTES.services, icon: Wrench },
      { title: "Reported Content", href: ROUTES.reportedContent, icon: Flag, badge: openReports, badgeLabel: "Open Reports" },
    ],
  },
  {
    label: "Insights",
    items: [
      { title: "Reports", href: ROUTES.reports, icon: ChartColumn },
      { title: "Support", href: ROUTES.support, icon: Headset, badge: supportOpen, badgeLabel: "Waiting on Us" },
      { title: "Notifications", href: ROUTES.notifications, icon: BellRing, badge: waiting, badgeLabel: "Waiting on Staff" },
      { title: "Settings", href: ROUTES.settings, icon: Settings },
    ],
  },
]

/** Staff menu in the header: the admin session is separate from customer/artisan accounts */
const AdminMenu = () => {
  const signOut = useAdminSignOut()
  const { data: me } = useStaffMe()
  const name = me ? `${me.first_name} ${me.last_name}`.trim() || me.email : "Staff"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" className="h-10 gap-2 rounded-full px-1.5 sm:pr-3" />}>
        {me?.profile_image ? (
          <UseAvatar src={me.profile_image} name={name} aspectRatio="size-8" className="text-xs" />
        ) : (
          <Avatar className="size-8">
            <AvatarFallback className="bg-secondary-blue text-white">
              <ShieldCheck className="size-4" />
            </AvatarFallback>
          </Avatar>
        )}
        <span className="hidden max-w-40 truncate text-sm font-medium text-hw-grey-900 sm:inline">{me ? me.first_name || name : "Staff"}</span>
        <ChevronDown className="hidden size-4 text-hw-grey-500 sm:inline" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col">
            <span className="truncate text-sm font-semibold text-hw-grey-900">{name}</span>
            <span className="text-xs font-normal text-hw-grey-500">
              {me ? `${me.role === "ADMIN" ? "Admin" : "Support"} · HandWorkExpert` : "HandWorkExpert Staff"}
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href={ROUTES.settings} />}>
          <Settings />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/" />}>
          <Globe />
          Back to Website
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" onClick={signOut}>
          <LogOut />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The admin console in the same frame as the customer and artisan dashboards */
const AdminShell = ({ children }: { children: React.ReactNode }) => {
  const signOut = useAdminSignOut()
  const { data: reportCounts } = useAdminReportCounts()
  const { data: notifications } = useAdminNotifications()
  const { data: supportCounts } = useAdminSupportCounts()
  const { data: advanceCounts } = useAdvanceCounts()
  return (
    <DashboardShell nav={adminNav(reportCounts?.open ?? 0, notifications?.needs_action ?? 0, supportCounts?.open ?? 0, advanceCounts?.awaiting ?? 0)} headerActions={<><AdminGuideMenu /><AdminMenu /></>} onSignOut={signOut} showSupport={false} sessionTimeout={<AdminSessionTimeout />}>
      {children}
      <AdminTours />
    </DashboardShell>
  )
}

export default AdminShell
