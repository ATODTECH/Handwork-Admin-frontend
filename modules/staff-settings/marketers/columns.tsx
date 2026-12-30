import { MoreHorizontal } from "lucide-react"
import { createDataTableColumns } from "@/components/table-data/columns"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Marketer } from "@/types/admin/marketers"

const column = createDataTableColumns<Marketer>()

export interface MarketerActions {
  onEdit: (marketer: Marketer) => void
  onDeactivate: (marketer: Marketer) => void
  onReactivate: (marketer: Marketer) => void
}

const ActionsMenu = ({ marketer, actions }: { marketer: Marketer, actions: MarketerActions }) => (
  <DropdownMenu>
    <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${marketer.name}`} />}>
      <MoreHorizontal />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="w-44">
      <DropdownMenuItem onClick={() => actions.onEdit(marketer)}>Edit</DropdownMenuItem>
      <DropdownMenuSeparator />
      {marketer.is_active ? (
        <DropdownMenuItem variant="destructive" onClick={() => actions.onDeactivate(marketer)}>Deactivate</DropdownMenuItem>
      ) : (
        <DropdownMenuItem onClick={() => actions.onReactivate(marketer)}>Reactivate</DropdownMenuItem>
      )}
    </DropdownMenuContent>
  </DropdownMenu>
)

/** `onView` shows who signed up with the code. `actions` only for admins */
export const marketerColumns = (onView: (marketer: Marketer) => void, actions?: MarketerActions) =>
  column.columns([
    column.display({
      id: "name",
      header: "Name",
      cell: ({ row: { original } }) => (
        <div className="flex min-w-0 flex-col">
          <span className="flex items-center gap-2 font-medium text-hw-grey-900">
            {original.name}
            {!original.is_active && <Badge variant="secondary">Deactivated</Badge>}
          </span>
          <span className="text-xs text-hw-grey-500 tabular-nums">{original.phone}</span>
        </div>
      ),
    }),
    column.display({
      id: "state",
      header: "State",
      cell: ({ row: { original } }) => original.state || <span className="text-hw-grey-500">Not set</span>,
    }),
    column.display({
      id: "areas",
      header: "Areas",
      cell: ({ row: { original } }) => (
        <div className="flex max-w-72 flex-wrap gap-1">
          {original.areas.map((area) => (
            <Badge key={area} variant="secondary">{area}</Badge>
          ))}
        </div>
      ),
    }),
    column.accessor("code", {
      header: "Code",
      meta: { cellClassName: "font-semibold text-hw-grey-900 tabular-nums" },
    }),
    column.display({
      id: "signups",
      header: "Signups",
      cell: ({ row: { original } }) => (
        <Button
          variant="link"
          className="h-auto p-0 text-hw-secondary tabular-nums"
          aria-label={`See the ${original.signups} signed up by ${original.name}`}
          onClick={() => onView(original)}
        >
          {original.signups}
        </Button>
      ),
    }),
    column.display({
      id: "actions",
      meta: { headerClassName: "text-right", cellClassName: "text-right" },
      cell: ({ row: { original } }) => (
        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" size="sm" onClick={() => onView(original)}>
            View Signups
          </Button>
          {actions && <ActionsMenu marketer={original} actions={actions} />}
        </div>
      ),
    }),
  ])
