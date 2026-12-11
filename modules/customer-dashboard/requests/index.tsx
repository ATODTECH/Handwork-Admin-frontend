"use client"

import { useState } from "react"
import Link from "next/link"
import { ClipboardList, FileText, Film, ImageIcon, MapPin, Plus } from "lucide-react"
import CountTabs from "@/components/account/count-tabs"
import EmptyState from "@/components/account/empty-state"
import PageHeader from "@/components/account/page-header"
import QueryContent from "@/components/account/query-content"
import SectionCard from "@/components/account/section-card"
import { Button } from "@/components/ui/button"
import { useMyRequests } from "@/hooks/account/use-requests"
import { formatActivityDate, formatNairaAmount } from "@/lib/format"
import { formatLocation } from "@/lib/locations"
import { budgetLabel, filterRequests, type RequestGroup } from "@/lib/requests"
import { ACCOUNT_ROUTES, customerRequestRoute } from "@/lib/routes"
import type { JobRequest } from "@/types/account/requests"
import RequestStageBadge from "./request-stage-badge"

const TABS: { value: RequestGroup, label: string }[] = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "booked", label: "Booked" },
  { value: "done", label: "Completed" },
  { value: "closed", label: "Closed" },
]

// `!`: this project's `cn` doesn't merge Tailwind classes
const sectionClass = "rounded-xl! ring-black/10!"
/** The light orange "View details" button on list rows */
export const softButton = "bg-[#FDEDE7]! px-5! text-hw-primary! hover:bg-[#FBDDD1]!"

interface PostRequestButtonProps {
  label?: string
  variant?: React.ComponentProps<typeof Button>["variant"]
}

export const PostRequestButton = ({ label = "Post a request", variant }: PostRequestButtonProps) => (
  <Button variant={variant} render={<Link href={ACCOUNT_ROUTES.customerNewRequest} />} nativeButton={false}>
    <Plus data-icon="inline-start" />
    {label}
  </Button>
)

/** The first photo, with how many attachments there are; an icon tile when there are no photos */
const RequestThumbnail = ({ request }: { request: JobRequest }) => {
  const photo = request.attachments.find(({ kind, url }) => kind === "IMAGE" && url)?.url
  const count = request.attachments.length

  return (
    <div className="relative aspect-video shrink-0 overflow-hidden rounded-lg bg-[#F3F4F8] sm:aspect-auto sm:h-28 sm:w-36">
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- signed storage URL, not a configured image host
        <img src={photo} alt="" className="size-full object-cover" />
      ) : (
        <span className="flex size-full items-center justify-center text-hw-grey-500">
          <ClipboardList className="size-8" strokeWidth={1.5} />
        </span>
      )}
      {count > 0 && (
        <span className="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-md bg-black/70 px-1.5 py-0.5 text-[11px] font-medium text-white">
          {request.attachments.some(({ kind }) => kind === "IMAGE") ? (
            <ImageIcon className="size-3" />
          ) : request.attachments.some(({ kind }) => kind === "VIDEO") ? (
            <Film className="size-3" />
          ) : (
            <FileText className="size-3" />
          )}
          {count}
        </span>
      )}
    </div>
  )
}

const RequestRow = ({ request }: { request: JobRequest }) => {
  const where = request.fulfilment === "REMOTE" ? "Remote" : formatLocation(request)
  const href = customerRequestRoute(request.id)

  return (
    <li className="flex flex-col gap-4 rounded-xl border border-black/10 bg-white p-3 sm:flex-row sm:items-center">
      <RequestThumbnail request={request} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="text-hw-grey-500">{request.reference}</span>
          <RequestStageBadge stage={request.stage} className="h-5 px-2 text-[11px]" />
          {request.status === "OPEN" && request.offer_count > 0 && (
            <span className="font-medium text-secondary-blue tabular-nums">
              {request.offer_count} {request.offer_count === 1 ? "offer" : "offers"}
            </span>
          )}
        </div>
        <Link href={href} className="truncate rounded-sm text-base font-medium text-hw-grey-900 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-hw-primary/40 sm:text-lg">
          {request.title}
        </Link>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-hw-grey-500">
          {where && (
            <span className="flex items-center gap-1">
              <MapPin className="size-3.5" />
              {where}
            </span>
          )}
          {where && <span className="h-3 w-px bg-hw-grey-300" aria-hidden />}
          <span>{formatActivityDate(request.published_at ?? request.created_at)}</span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 rounded-lg bg-[#F7F7F9] p-3 sm:justify-start sm:py-4">
        <div className="flex flex-col gap-0.5 sm:min-w-36">
          <span className="text-xs text-hw-grey-500">Budget</span>
          <span className="text-base font-semibold text-hw-grey-900 tabular-nums">{budgetLabel(request, formatNairaAmount)}</span>
        </div>
        <span className="hidden h-12 w-px bg-black/10 sm:block" aria-hidden />
        <Button variant="secondary" className={softButton} render={<Link href={href} />} nativeButton={false}>
          View details
        </Button>
      </div>
    </li>
  )
}

/** The customer's requests, by where they stand */
const CustomerRequests = () => {
  const { data = [], isPending, isError, refetch } = useMyRequests()
  const [tab, setTab] = useState<RequestGroup>("all")
  const visible = filterRequests(data, tab)
  const tabLabel = TABS.find(({ value }) => value === tab)?.label.toLowerCase()

  return (
    <>
      <PageHeader
        title="My requests"
        description="Describe what you need once, get offers from artisans, and pick the best one."
        actions={<PostRequestButton />}
      />
      <SectionCard title="Requests" className={sectionClass} contentClassName="flex flex-col gap-4">
        <CountTabs
          label="Requests by status"
          tabs={TABS.map((item) => ({ ...item, count: isPending ? undefined : filterRequests(data, item.value).length }))}
          value={tab}
          onChange={setTab}
        />
        <QueryContent
          isPending={isPending}
          isError={isError}
          onRetry={refetch}
          isEmpty={!visible.length}
          empty={
            <div className="rounded-xl border border-dashed border-black/15">
              <EmptyState
                icon={ClipboardList}
                title={tab === "all" ? "No requests yet" : `No ${tabLabel} requests`}
                description="Post a request to start receiving offers from artisans."
                action={tab === "all" ? <PostRequestButton /> : undefined}
              />
            </div>
          }
        >
          <ul className="flex flex-col gap-3">
            {visible.map((request) => (
              <RequestRow key={request.id} request={request} />
            ))}
          </ul>
        </QueryContent>
      </SectionCard>
    </>
  )
}

export default CustomerRequests
