"use client"

import { Children } from "react"
import { Info } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

/**
 * A status badge for a table cell. Notes about it (why it failed, who approved it) stay out of the row and
 * open from an info icon beside the badge, on hover or tap, so rows stay one line tall.
 */
export const StatusCell = ({ badge, children, label = "Details" }: { badge: React.ReactNode, children?: React.ReactNode, label?: string }) => {
  const notes = Children.toArray(children)

  return (
    <div className="flex items-center gap-1.5">
      {badge}
      {notes.length > 0 && (
        <Popover>
          <PopoverTrigger
            openOnHover
            delay={150}
            aria-label={label}
            className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-hw-grey-500 hover:bg-muted hover:text-hw-grey-900 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Info className="size-3.5" />
          </PopoverTrigger>
          <PopoverContent side="top" className="flex w-72 flex-col gap-1.5 text-left whitespace-normal">
            {notes}
          </PopoverContent>
        </Popover>
      )}
    </div>
  )
}

/** One line of detail inside a StatusCell's popup */
export const CellNote = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs leading-relaxed text-hw-grey-700">{children}</p>
)
