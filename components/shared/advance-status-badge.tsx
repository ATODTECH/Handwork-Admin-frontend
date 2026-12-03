import { cn } from "cn"
import { Badge } from "@/components/ui/badge"
import { advanceStatus } from "@/lib/advances"
import { SEMANTIC_TONES } from "@/lib/tones"
import type { AdvanceStatus } from "@/types/account/advances"

interface AdvanceStatusBadgeProps {
  status: AdvanceStatus
  viewer: "customer" | "artisan" | "staff"
  className?: string
}

const AdvanceStatusBadge = ({ status, viewer, className }: AdvanceStatusBadgeProps) => {
  const { label, tone } = advanceStatus(status, viewer)
  const { chip, dot } = SEMANTIC_TONES[tone]

  return (
    <Badge className={cn("h-6 gap-1.5 px-2.5", chip, className)}>
      <span className={cn("size-1.5 rounded-full", dot)} />
      {label}
    </Badge>
  )
}

export default AdvanceStatusBadge
