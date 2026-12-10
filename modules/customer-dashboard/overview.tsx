"use client"

import Link from "next/link"
import { CalendarClock, CircleAlert, CircleCheckBig, Search, Wallet } from "lucide-react"
import PageHeader from "@/components/account/page-header"
import QueryContent from "@/components/account/query-content"
import SectionCard from "@/components/account/section-card"
import StatCard from "@/components/account/stat-card"
import ViewAllLink from "@/components/account/view-all-link"
import { Button } from "@/components/ui/button"
import { useMyBookings } from "@/hooks/account/use-dashboard"
import { useGreeting } from "@/hooks/account/use-greeting"
import { sortByRecent, summarizeBookings } from "@/lib/bookings"
import { formatNairaAmount } from "@/lib/format"
import { ACCOUNT_ROUTES } from "@/lib/routes"
import CategoryGrid from "./category-grid"
import NoBookingsYet from "./no-bookings-yet"
import PaySafelyCard from "./pay-safely-card"
import RecentBookings from "./recent-booking-card"
import { PostRequestButton } from "./requests"

const RECENT_LIMIT = 2
const CATEGORY_LIMIT = 4

// `!`: this project's `cn` doesn't merge Tailwind classes
const sectionClass = "rounded-xl! ring-black/10!"
const sectionTitleClass = "text-xl! text-secondary-blue!"

const CustomerOverview = () => {
  const { data: bookings = [], isPending, isError, refetch } = useMyBookings()
  const stats = summarizeBookings(bookings)
  const recent = sortByRecent(bookings).slice(0, RECENT_LIMIT)
  const greeting = useGreeting()

  return (
    <>
      <PageHeader
        title={
          <span className="flex items-center gap-2 sm:text-[28px]">
            {greeting}
            <span aria-hidden className="inline-block origin-[70%_70%] motion-safe:animate-[wave_2s_ease-in-out_0.4s_1]">
              👋
            </span>
          </span>
        }
        description="Post what you need and compare offers, or book a verified artisan directly."
        actions={
          <>
            <PostRequestButton label="Post a Request" variant="outline" />
            <Button render={<Link href={ACCOUNT_ROUTES.customerArtisans} />} nativeButton={false}>
              <Search data-icon="inline-start" />
              Find an Artisan
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
        <StatCard label="Active bookings" value={stats.active} icon={CalendarClock} tone="info" loading={isPending} />
        <StatCard label="Needs your attention" value={stats.needsAction} icon={CircleAlert} tone="brand" loading={isPending} />
        <StatCard label="Completed jobs" value={stats.completed} icon={CircleCheckBig} tone="success" loading={isPending} />
        <StatCard label="Total spent" value={formatNairaAmount(stats.totalSpent)} icon={Wallet} tone="warning" loading={isPending} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
        <SectionCard
          title="Recent bookings"
          action={<ViewAllLink href={ACCOUNT_ROUTES.customerBookings} />}
          className={`min-w-0 ${sectionClass}`}
          titleClassName={sectionTitleClass}
        >
          <QueryContent isPending={isPending} isError={isError} onRetry={refetch} isEmpty={!recent.length} empty={<NoBookingsYet />}>
            <RecentBookings bookings={recent} />
          </QueryContent>
        </SectionCard>
        <PaySafelyCard className={`min-w-0 ${sectionClass}`} titleClassName={sectionTitleClass} />
      </div>

      <SectionCard
        title="Explore categories"
        action={<ViewAllLink href={ACCOUNT_ROUTES.customerArtisans} label="See all artisans" />}
        className={sectionClass}
        titleClassName={sectionTitleClass}
      >
        <CategoryGrid limit={CATEGORY_LIMIT} />
      </SectionCard>
    </>
  )
}

export default CustomerOverview
