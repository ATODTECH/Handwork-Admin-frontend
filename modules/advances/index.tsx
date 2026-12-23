"use client"

import { useMemo, useState } from "react"
import ReasonDialog from "@/components/shared/reason-dialog"
import { FilterTabs, type FilterTab } from "@/components/shared/filter-tabs"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable } from "@/components/table-data/data-table"
import { DataTablePagination } from "@/components/table-data/data-table-pagination"
import { useAdvanceCounts, useAdvances, useRejectAdvance } from "@/hooks/admin/use-advances"
import { usePageHeading } from "@/hooks/admin/use-page-heading"
import { useIsStaffAdmin } from "@/hooks/admin/use-staff"
import { formatNairaAmount } from "@/lib/format"
import type { AdvanceFilter, AdvanceForReview } from "@/types/admin/advances"
import { advanceColumns } from "./columns"
import ReleaseDialog from "./release-dialog"

const PAGE_SIZE = 10

const TABS: { value: AdvanceFilter, label: string }[] = [
  { value: "awaiting", label: "Ready to Release" },
  { value: "with_customer", label: "With the Customer" },
  { value: "released", label: "Released" },
  { value: "closed", label: "Declined or Cancelled" },
]

const EMPTY: Record<AdvanceFilter, string> = {
  awaiting: "No advances are waiting to be released.",
  with_customer: "No requests are waiting for customers to confirm.",
  released: "No advances have been released yet.",
  closed: "No declined, rejected or cancelled requests.",
}

const QUICK_REASONS = [
  "The amount doesn't match the materials the job needs.",
  "There's an open complaint about this artisan.",
  "Please speak to our support team before we release this.",
]

/** Artisans' requests for part of a paid job upfront; admins release the ones customers confirmed */
const AdvancesIndex = () => {
  const heading = usePageHeading()
  const [status, setStatus] = useState<AdvanceFilter>("awaiting")
  const [page, setPage] = useState(1)
  const [releasing, setReleasing] = useState<AdvanceForReview | null>(null)
  const [rejecting, setRejecting] = useState<AdvanceForReview | null>(null)
  const reject = useRejectAdvance()

  const list = useAdvances(status)
  const counts = useAdvanceCounts()
  const advances = list.data ?? []
  const isAdmin = useIsStaffAdmin()
  const columns = useMemo(() => advanceColumns(isAdmin ? { onRelease: setReleasing, onReject: setRejecting } : {}), [isAdmin])
  const tabs: FilterTab<AdvanceFilter>[] = TABS.map((tab) => ({ ...tab, count: counts.data?.[tab.value] }))

  const lastPage = Math.max(1, Math.ceil(advances.length / PAGE_SIZE))
  const currentPage = Math.min(page, lastPage)
  const pageRows = advances.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const changeStatus = (next: AdvanceFilter) => {
    setStatus(next)
    setPage(1)
  }

  return (
    <section className="flex flex-col gap-6">
      <PageHeader
        title={heading?.title ?? "Advances"}
        description={heading?.description ?? "Release advances customers have confirmed."}
        action={null}
      />

      <FilterTabs tour="tabs" label="Advance status" tabs={tabs} value={status} onChange={changeStatus} className="w-fit" />

      <DataTable
        tour="table"
        label="Advance requests"
        columns={columns}
        data={pageRows}
        getRowId={(row) => String(row.id)}
        isLoading={list.isPending}
        isRefreshing={list.isFetching && !list.isPending}
        error={list.error}
        onRetry={() => list.refetch()}
        isRetrying={list.isRefetching}
        skeletonRows={5}
        emptyMessage={EMPTY[status]}
        className="rounded-xl bg-hw-base-white"
        footer={
          advances.length > PAGE_SIZE && (
            <DataTablePagination
              page={currentPage}
              pageSize={PAGE_SIZE}
              total={advances.length}
              onPageChange={setPage}
              noun={{ one: "request", other: "requests" }}
            />
          )
        }
      />

      <ReleaseDialog advance={releasing} onOpenChange={(open) => !open && setReleasing(null)} />
      <ReasonDialog
        open={rejecting !== null}
        onOpenChange={(open) => !open && setRejecting(null)}
        title={`Reject ${rejecting ? formatNairaAmount(rejecting.amount) : ""} for ${rejecting?.artisan.name ?? ""}`}
        description="Nothing is paid out. We'll send the artisan this reason, and tell the customer their payment stays with us."
        quickReasons={QUICK_REASONS}
        placeholder="e.g. The amount is more than the materials for this job cost."
        submitLabel="Reject Advance"
        pending={reject.isPending}
        onSubmit={(reason, done) =>
          rejecting &&
          reject.mutate({ id: rejecting.id, reason }, {
            onSuccess: () => {
              done()
              setRejecting(null)
            },
          })
        }
      />
    </section>
  )
}

export default AdvancesIndex
