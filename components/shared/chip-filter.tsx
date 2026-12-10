"use client"

import { cn } from "cn"

export interface ChipOption<T extends string> {
  value: T
  label: string
}

interface ChipFilterProps<T extends string> {
  label: string
  options: ChipOption<T>[]
  /** null is the "all" chip */
  value: T | null
  onChange: (value: T | null) => void
  allLabel?: string
  className?: string
}

/** A row of toggle chips that narrows a list, with an "all" chip first; scrolls sideways when it doesn't fit */
const ChipFilter = <T extends string>({ label, options, value, onChange, allLabel = "All", className }: ChipFilterProps<T>) => {
  const chips: { value: T | null, label: string }[] = [{ value: null, label: allLabel }, ...options]
  return (
    <div role="group" aria-label={label} className={cn("no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-0.5", className)}>
      {chips.map((chip) => {
        const active = chip.value === value
        return (
          <button
            key={chip.value ?? "all"}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(chip.value)}
            className={cn(
              "h-9 shrink-0 rounded-full border px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-hw-primary/40",
              active
                ? "border-[#C9CEF0] bg-[#E9EBFB] text-secondary-blue"
                : "border-black/10 bg-white text-hw-grey-700 hover:border-black/20 hover:text-hw-grey-900",
            )}
          >
            {chip.label}
          </button>
        )
      })}
    </div>
  )
}

export default ChipFilter
