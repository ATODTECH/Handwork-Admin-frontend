"use client"

import { cn } from "cn"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export interface CountTab<T extends string> {
  value: T
  label: string
  /** Hidden while the list loads */
  count?: number
}

interface CountTabsProps<T extends string> {
  label: string
  tabs: CountTab<T>[]
  value: T
  onChange: (value: T) => void
}

/** A grey segmented bar of tabs, each with how many items it holds; scrolls sideways on narrow screens */
const CountTabs = <T extends string>({ label, tabs, value, onChange }: CountTabsProps<T>) => (
  <Tabs value={value} onValueChange={(next) => onChange(next as T)}>
    <div className="no-scrollbar -mx-1 overflow-x-auto px-1">
      {/* Scoped like shadcn's own h-8, or that rule wins */}
      <TabsList aria-label={label} className="h-auto! gap-1 rounded-lg bg-[#F2F3F7]! p-1 group-data-horizontal/tabs:h-auto!">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="h-auto! flex-none gap-2 rounded-md px-3 py-1.5 text-[13px] font-normal text-hw-grey-500 data-active:bg-white data-active:font-medium data-active:text-hw-grey-900 data-active:shadow-sm"
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className={cn("rounded-full px-1.5 text-[11px] font-semibold tabular-nums", tab.value === value ? "bg-[#E9EBFB] text-secondary-blue" : "bg-white/70 text-hw-grey-500")}>
                {tab.count}
              </span>
            )}
          </TabsTrigger>
        ))}
      </TabsList>
    </div>
  </Tabs>
)

export default CountTabs
