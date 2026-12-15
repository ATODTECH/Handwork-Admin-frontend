"use client"

import { useState } from "react"
import CountTabs from "@/components/account/count-tabs"
import PageHeader from "@/components/account/page-header"
import QueryContent from "@/components/account/query-content"
import SectionCard from "@/components/account/section-card"
import { useMyBookings } from "@/hooks/account/use-dashboard"
import { filterByGroup, sortByRecent, type BookingGroup } from "@/lib/bookings"
import NoBookingsYet from "./no-bookings-yet"
import RecentBookings from "./recent-booking-card"
import { PostRequestButton } from "./requests"

const TABS: { value: BookingGroup | "all", label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "action", label: "Needs Your Action" },
  { value: "done", label: "Completed" },
  { value: "closed", label: "Closed" },
]

// `!`: this project's `cn` doesn't merge Tailwind classes
const sectionClass = "rounded-xl! ring-black/10!"

const CustomerBookings = () => {
  const { data = [], isPending, isError, refetch } = useMyBookings()
  const [tab, setTab] = useState<BookingGroup | "all">("all")
  const bookings = sortByRecent(data)
  const visible = filterByGroup(bookings, tab)
  const tabLabel = TABS.find(({ value }) => value === tab)?.label

  return (
    <>
      <PageHeader
        title="Bookings"
        description="Track every job, pay or turn down prices, confirm finished work, and report problems."
        actions={<PostRequestButton />}
      />
      <SectionCard title="Bookings" className={sectionClass} contentClassName="flex flex-col gap-4">
        <CountTabs
          label="Bookings by status"
          tabs={TABS.map((item) => ({ ...item, count: isPending ? undefined : filterByGroup(bookings, item.value).length }))}
          value={tab}
          onChange={setTab}
        />
        <QueryContent
          isPending={isPending}
          isError={isError}
          onRetry={refetch}
          isEmpty={!visible.length}
          empty={<NoBookingsYet title={tab === "all" ? undefined : tab === "action" ? "Nothing Needs Your Action" : `No ${tabLabel} Bookings`} />}
        >
          <RecentBookings bookings={visible} panel />
        </QueryContent>
      </SectionCard>
    </>
  )
}

export default CustomerBookings
