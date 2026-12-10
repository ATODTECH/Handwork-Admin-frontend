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
}

/** A headline figure: icon and label, then the number */
const StatCard = ({ label, value, hint, icon: Icon, tone, loading }: StatCardProps) => (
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
