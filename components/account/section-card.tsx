import { cn } from "cn"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface SectionCardProps {
  /** For linking straight to the panel, e.g. /settings#services */
  id?: string
  title: string
  description?: string
  /** Top-right slot, e.g. a "View all" link */
  action?: React.ReactNode
  className?: string
  titleClassName?: string
  contentClassName?: string
  /** Marker the page tours point at */
  tour?: string
  children: React.ReactNode
}

/** A titled dashboard panel */
const SectionCard = ({ id, title, description, action, className, titleClassName, contentClassName, tour, children }: SectionCardProps) => (
  <Card id={id} data-tour={tour} className={cn("gap-5 rounded-2xl shadow-none ring-hw-border", id && "scroll-mt-24", className)}>
    <CardHeader>
      <CardTitle className={cn("text-base font-semibold text-hw-grey-900", titleClassName)}>{title}</CardTitle>
      {description && <CardDescription>{description}</CardDescription>}
      {action && <CardAction>{action}</CardAction>}
    </CardHeader>
    <CardContent className={contentClassName}>{children}</CardContent>
  </Card>
)

export default SectionCard
