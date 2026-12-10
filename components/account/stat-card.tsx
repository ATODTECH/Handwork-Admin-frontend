import type { LucideIcon } from "lucide-react"
import { cn } from "cn"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { SEMANTIC_TONES, type SemanticTone } from "@/lib/tones"

interface StatCardProps {
  label: string
  value: React.ReactNode
  hint?: string
  icon: LucideIcon
  tone: SemanticTone
  loading?: boolean
  /** `side`: a larger icon to the left of the label, figure and hint (Payments) */
  layout?: "stacked" | "side"
}

/** A headline figure: icon and label, then the number */
const StatCard = ({ label, value, hint, icon: Icon, tone, loading, layout = "stacked" }: StatCardProps) =>
  layout === "side" ? (
    <Card className="flex-row items-center gap-4 rounded-lg p-4 shadow-none ring-black/10 sm:p-5">
      <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-lg", SEMANTIC_TONES[tone].icon)}>
        <Icon className="size-5" />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-sm text-hw-grey-500">{label}</span>
        {loading ? (
          <Skeleton className="h-8 w-28" />
        ) : (
          <span className="text-2xl font-semibold tracking-tight text-hw-grey-900 tabular-nums sm:text-[28px]">{value}</span>
        )}
        {hint && <span className="text-xs text-hw-grey-500">{hint}</span>}
      </div>
    </Card>
  ) : (
  <Card className="gap-2 rounded-lg p-4 shadow-none ring-black/10 sm:p-5">
    <div className="flex items-center gap-3 sm:gap-4">
      <span className={cn("flex size-7.5 shrink-0 items-center justify-center rounded-md", SEMANTIC_TONES[tone].icon)}>
        <Icon className="size-4.5" />
      </span>
      <span className="text-xs text-hw-grey-700 sm:text-sm">{label}</span>
    </div>
    <div className="flex flex-col gap-1">
      {loading ? (
        <Skeleton className="h-9 w-20" />
      ) : (
        <span className="text-2xl font-medium tracking-tight text-hw-grey-900 tabular-nums sm:text-3xl">{value}</span>
      )}
      {hint && <span className="hidden text-xs text-hw-grey-500 sm:block">{hint}</span>}
    </div>
  </Card>
  )

export default StatCard
