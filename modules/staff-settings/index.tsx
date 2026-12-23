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
import ProfilePanel from "./profile-panel"
import StaffPanel from "./staff-panel"

type Tab = "profile" | "staff" | "guides"

/** `?tab=guides` (the header's All Guides) opens that tab */
const TabFromAddress = ({ onTab }: { onTab: (tab: Tab) => void }) => {
  const tab = useSearchParams().get("tab")
  useEffect(() => {
    if (tab === "guides" || tab === "staff" || tab === "profile") onTab(tab)
  }, [tab, onTab])
  return null
}

/** The staff member's own profile and password, and the staff list (managed by admins) */
const StaffSettingsIndex = () => {
  const heading = usePageHeading()
  const [tab, setTab] = useState<Tab>("profile")
  const { data: me, isPending, isError, refetch } = useStaffMe()

  return (
    <section className="flex flex-col gap-6">
      <PageHeader title={heading?.title ?? "Settings"} description={heading?.description ?? "Your profile and your team."} action={null} />
      <FilterTabs tour="tabs"
        label="Settings"
        tabs={[
          { label: "My Profile", value: "profile" },
          { label: "Staff", value: "staff" },
          { label: "Guides", value: "guides" },
        ]}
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
      ) : (
        <StaffPanel isAdmin={me.role === "ADMIN"} />
      )}
    </section>
  )
}

export default StaffSettingsIndex
