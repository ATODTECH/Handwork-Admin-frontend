"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Settings } from "lucide-react"
import EmptyState from "@/components/account/empty-state"
import { FilterTabs } from "@/components/shared/filter-tabs"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { usePageHeading } from "@/hooks/admin/use-page-heading"
import { useStaffMe } from "@/hooks/admin/use-staff"
import GuidesPanel from "./guides-panel"
import MarketersPanel from "./marketers/marketers-panel"
import ProfilePanel from "./profile-panel"
import StaffPanel from "./staff-panel"

const TABS = [
  { label: "My Profile", value: "profile" },
  { label: "Staff", value: "staff" },
  { label: "Marketers", value: "marketers" },
  { label: "Guides", value: "guides" },
] as const

type Tab = (typeof TABS)[number]["value"]

/** `?tab=guides` (the header's All Guides) opens that tab */
const TabFromAddress = ({ onTab }: { onTab: (tab: Tab) => void }) => {
  const tab = useSearchParams().get("tab")
  useEffect(() => {
    const known = TABS.find(({ value }) => value === tab)
    if (known) onTab(known.value)
  }, [tab, onTab])
  return null
}

/** The staff member's own profile and password, and the staff and marketer lists (managed by admins) */
const StaffSettingsIndex = () => {
  const heading = usePageHeading()
  const [tab, setTab] = useState<Tab>("profile")
  const { data: me, isPending, isError, refetch } = useStaffMe()

  return (
    <section className="flex flex-col gap-6">
      <PageHeader title={heading?.title ?? "Settings"} description={heading?.description ?? "Your profile and your team."} action={null} />
      <FilterTabs tour="tabs"
        label="Settings"
        tabs={TABS}
        value={tab}
        onChange={setTab}
        className="w-fit"
      />
      <Suspense fallback={null}>
        <TabFromAddress onTab={setTab} />
      </Suspense>
      {tab === "guides" ? (
        <GuidesPanel />
      ) : isPending ? (
        <Skeleton className="h-96 rounded-2xl" />
      ) : isError || !me ? (
        <EmptyState icon={Settings} title="Couldn't Load Your Settings" description="Check your connection and try again." action={<Button onClick={() => refetch()}>Try Again</Button>} />
      ) : tab === "profile" ? (
        <ProfilePanel me={me} />
      ) : tab === "marketers" ? (
        <MarketersPanel isAdmin={me.role === "ADMIN"} />
      ) : (
        <StaffPanel isAdmin={me.role === "ADMIN"} />
      )}
    </section>
  )
}

export default StaffSettingsIndex
