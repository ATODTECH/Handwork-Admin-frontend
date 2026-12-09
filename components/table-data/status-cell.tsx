import { cn } from "cn"

/**
 * A status badge with notes under it, for a table cell. Cells don't wrap by default, so the notes
 * would run past the cell (and the header) without `whitespace-normal`.
 */
export const StatusCell = ({ badge, children, className }: { badge: React.ReactNode, children?: React.ReactNode, className?: string }) => (
  <div className={cn("flex max-w-56 flex-col items-start gap-1 whitespace-normal", className)}>
    {badge}
    {children}
  </div>
)

/** A short grey line in a table cell; `clamp` cuts long text to two lines, with the rest on hover */
export const CellNote = ({ children, clamp = false }: { children: React.ReactNode, clamp?: boolean }) => (
  <span title={clamp && typeof children === "string" ? children : undefined} className={cn("text-xs text-hw-grey-500", clamp && "line-clamp-2")}>
    {children}
  </span>
)
