import { RefreshCw } from "lucide-react"
import SubmitButton from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"
import { useCheckWithdrawal } from "@/hooks/admin/use-withdrawals"
import WithdrawalStatusBadge from "@/components/shared/withdrawal-status-badge"
import { createDataTableColumns } from "@/components/table-data/columns"
import { formatActivityDate, formatNairaAmount } from "@/lib/format"
import type { WithdrawalForReview } from "@/types/admin/withdrawals"
import { CellNote, StatusCell } from "@/components/table-data/status-cell"

const column = createDataTableColumns<WithdrawalForReview>()

interface PayoutActions {
  /** Left out for Support staff: only admins approve or reject payouts */
  onApprove?: (withdrawal: WithdrawalForReview) => void
  onReject?: (withdrawal: WithdrawalForReview) => void
  /** Admins can ask Paystack about a withdrawal stuck sending */
  canCheck?: boolean
}

/** Its own mutation per row, so only the row being checked shows a spinner */
const CheckWithPaystackButton = ({ withdrawal }: { withdrawal: WithdrawalForReview }) => {
  const { mutate, isPending } = useCheckWithdrawal()
  return (
    <SubmitButton type="button" variant="outline" size="sm" pending={isPending} pendingText="Checking…" onClick={() => mutate(withdrawal.id)}>
      <RefreshCw data-icon="inline-start" />
      Check with Paystack
    </SubmitButton>
  )
}

export const payoutColumns = ({ onApprove, onReject, canCheck = false }: PayoutActions) =>
  column.columns([
    column.display({
      id: "artisan",
      header: "Artisan",
      cell: ({ row: { original } }) => (
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-medium text-hw-grey-900">{original.artisan.name}</span>
          <span className="truncate text-xs text-hw-grey-500">{original.artisan.email}</span>
        </div>
      ),
    }),
    column.accessor("amount", {
      header: "Amount",
      meta: { cellClassName: "font-semibold text-hw-grey-900 tabular-nums" },
      cell: ({ getValue }) => formatNairaAmount(getValue()),
    }),
    column.display({
      id: "account",
      header: "Bank account",
      meta: { cellClassName: "text-hw-grey-700" },
      cell: ({ row: { original } }) => (
        <div className="flex min-w-0 flex-col">
          <span className="truncate">{original.account_name}</span>
          <span className="truncate text-xs text-hw-grey-500">
            {original.bank_name} · {original.account_number}
          </span>
        </div>
      ),
    }),
    column.accessor("created_at", {
      header: "Requested",
      meta: { cellClassName: "text-hw-grey-700" },
      cell: ({ getValue }) => <time dateTime={getValue()}>{formatActivityDate(getValue())}</time>,
    }),
    column.accessor("status", {
      header: "Status",
      cell: ({ getValue, row: { original } }) => (
        <StatusCell badge={<WithdrawalStatusBadge status={getValue()} />}>
          {original.note && <CellNote>{original.note}</CellNote>}
          {original.reviewed_by && getValue() !== "PENDING" && <CellNote>by {original.reviewed_by}</CellNote>}
        </StatusCell>
      ),
    }),
    column.display({
      id: "actions",
      meta: { headerClassName: "text-right", cellClassName: "text-right" },
      cell: ({ row: { original } }) =>
        original.status === "PROCESSING" ? (
          canCheck && <CheckWithPaystackButton withdrawal={original} />
        ) : original.status === "PENDING" &&
        (onApprove && onReject ? (
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => onReject(original)}>
              Reject
            </Button>
            <Button size="sm" onClick={() => onApprove(original)}>
              Approve
            </Button>
          </div>
        ) : (
          <span className="text-xs text-hw-grey-500">Admins approve payouts</span>
        )),
    }),
  ])
