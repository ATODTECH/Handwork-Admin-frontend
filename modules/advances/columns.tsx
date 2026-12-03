import AdvanceStatusBadge from "@/components/shared/advance-status-badge"
import { Button } from "@/components/ui/button"
import { createDataTableColumns } from "@/components/table-data/columns"
import { formatActivityDate, formatNairaAmount } from "@/lib/format"
import type { AdvanceForReview } from "@/types/admin/advances"

const column = createDataTableColumns<AdvanceForReview>()

interface AdvanceActions {
  /** Left out for Support staff: only admins release or reject advances */
  onRelease?: (advance: AdvanceForReview) => void
  onReject?: (advance: AdvanceForReview) => void
}

export const advanceColumns = ({ onRelease, onReject }: AdvanceActions) =>
  column.columns([
    column.display({
      id: "artisan",
      header: "Artisan",
      cell: ({ row: { original } }) => (
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-medium text-hw-grey-900">{original.artisan.name}</span>
          <span className="truncate text-xs text-hw-grey-500">for {original.client.name}</span>
        </div>
      ),
    }),
    column.display({
      id: "job",
      header: "Job",
      meta: { cellClassName: "text-hw-grey-700" },
      cell: ({ row: { original } }) => (
        <div className="flex min-w-0 flex-col">
          <span className="truncate">{original.job.services.join(", ") || "Service"} · #{original.booking}</span>
          <span className="truncate text-xs text-hw-grey-500">
            Paid {formatNairaAmount(original.job.paid)} · {original.job.status}
          </span>
        </div>
      ),
    }),
    column.accessor("amount", {
      header: "Amount",
      meta: { cellClassName: "font-semibold text-hw-grey-900 tabular-nums" },
      cell: ({ getValue }) => formatNairaAmount(getValue()),
    }),
    column.accessor("reason", {
      header: "For",
      meta: { cellClassName: "text-hw-grey-700" },
      cell: ({ getValue }) => <p className="line-clamp-2 max-w-64 text-xs leading-relaxed whitespace-pre-line">{getValue()}</p>,
    }),
    column.accessor("created_at", {
      header: "Asked",
      meta: { cellClassName: "text-hw-grey-700" },
      cell: ({ getValue }) => <time dateTime={getValue()}>{formatActivityDate(getValue())}</time>,
    }),
    column.accessor("status", {
      header: "Status",
      cell: ({ getValue, row: { original } }) => (
        <div className="flex max-w-56 flex-col items-start gap-1">
          <AdvanceStatusBadge status={getValue()} viewer="staff" />
          {original.note && <span className="text-xs text-hw-grey-500">{original.note}</span>}
          {getValue() === "RELEASED" && (
            <span className="text-xs text-hw-grey-500">
              {original.sent_to_bank ? "Sent to their bank" : "Added to their balance"}
              {original.reviewed_by && ` · by ${original.reviewed_by}`}
            </span>
          )}
          {getValue() === "REJECTED" && original.reviewed_by && <span className="text-xs text-hw-grey-500">by {original.reviewed_by}</span>}
        </div>
      ),
    }),
    column.display({
      id: "actions",
      meta: { headerClassName: "text-right", cellClassName: "text-right" },
      cell: ({ row: { original } }) => {
        const open = original.status === "APPROVED" || original.status === "PENDING"
        if (!open) return null
        if (!onRelease || !onReject) return <span className="text-xs text-hw-grey-500">Admins release advances</span>
        return (
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => onReject(original)}>
              Reject
            </Button>
            {original.status === "APPROVED" && (
              <Button size="sm" onClick={() => onRelease(original)}>
                Release
              </Button>
            )}
          </div>
        )
      },
    }),
  ])
