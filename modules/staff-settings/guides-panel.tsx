"use client"

import { Compass, Map } from "lucide-react"
import SectionCard from "@/components/account/section-card"
import { useStartAdminTour } from "@/components/admin/admin-tours"
import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { ADMIN_CONSOLE_TOUR_ID, ADMIN_PAGE_TOURS } from "@/lib/admin-tours"
import { ROUTES } from "@/lib/routes"

const GUIDES = [
  {
    id: ADMIN_CONSOLE_TOUR_ID,
    path: ROUTES.dashboard,
    title: "Full Console Tour",
    summary: "Every page, your role, and how money moves. Start here if you're new.",
    icon: Map,
  },
  ...ADMIN_PAGE_TOURS.map((tour) => ({ ...tour, icon: Compass })),
]

/** Every admin walkthrough, to take again at any time */
const GuidesPanel = () => {
  const startTour = useStartAdminTour()

  return (
    <SectionCard
      title="Guides"
      description="Step-by-step tours of the admin console. Each page's guide starts on its own the first time you open that page; replay any of them here, or from Guide at the top of every page."
    >
      <ItemGroup className="gap-3">
        {GUIDES.map(({ id, path, title, summary, icon: Icon }) => (
          <Item key={id} variant="outline" className="rounded-xl bg-white">
            <ItemMedia>
              <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-hw-secondary">
                <Icon className="size-5" />
              </span>
            </ItemMedia>
            <ItemContent className="min-w-0 gap-1">
              <ItemTitle className="text-sm font-semibold text-hw-grey-900">{title}</ItemTitle>
              <ItemDescription className="text-xs">{summary}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant={id === ADMIN_CONSOLE_TOUR_ID ? "default" : "outline"} size="sm" onClick={() => startTour(id, path)}>
                Start
              </Button>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </SectionCard>
  )
}

export default GuidesPanel
