"use client"

import { CalendarCheck, ClipboardList, CreditCard, Gift, LayoutDashboard, LifeBuoy, MessageSquareText, Search, UserRoundCog } from "lucide-react"
import DashboardShell from "@/components/account/dashboard-shell"
import type { DashboardNavGroup } from "@/components/account/nav"
import ProductTour from "@/components/account/product-tour"
import { useUnreadMessages } from "@/hooks/account/use-messages"
import { useUnreadTickets } from "@/hooks/account/use-support"
import { ACCOUNT_ROUTES } from "@/lib/routes"
import { CUSTOMER_TOUR, CUSTOMER_TOUR_ID } from "@/lib/tours"

const customerNav = (unread: number, supportUnread: number): DashboardNavGroup[] => [
  {
    items: [
      { title: "Dashboard", href: ACCOUNT_ROUTES.customerHome, icon: LayoutDashboard, exact: true },
      { title: "Find an artisan", href: ACCOUNT_ROUTES.customerArtisans, icon: Search },
      { title: "My requests", href: ACCOUNT_ROUTES.customerRequests, icon: ClipboardList },
      { title: "My bookings", href: ACCOUNT_ROUTES.customerBookings, icon: CalendarCheck },
      { title: "Messages", href: ACCOUNT_ROUTES.customerMessages, icon: MessageSquareText, badge: unread },
      { title: "Payments", href: ACCOUNT_ROUTES.customerPayments, icon: CreditCard },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Refer & earn", href: ACCOUNT_ROUTES.customerRefer, icon: Gift },
      { title: "Profile & settings", href: ACCOUNT_ROUTES.customerSettings, icon: UserRoundCog },
      { title: "Help & support", href: ACCOUNT_ROUTES.customerSupport, icon: LifeBuoy, badge: supportUnread, badgeLabel: "New replies" },
    ],
  },
]

const CustomerShell = ({ children }: { children: React.ReactNode }) => {
  const unread = useUnreadMessages()
  const supportUnread = useUnreadTickets()
  return (
    <DashboardShell nav={customerNav(unread, supportUnread)} showSupport={false}>
      <ProductTour id={CUSTOMER_TOUR_ID} steps={CUSTOMER_TOUR} autoStartPath={ACCOUNT_ROUTES.customerHome} />
      {children}
    </DashboardShell>
  )
}

export default CustomerShell
