import { Badge } from "@/components/ui/badge"

interface RequestServiceBadgesProps {
  category?: string | null
  services: string[]
  /** A service we don't list, typed by the customer */
  customService?: string
}

/** A request's category and services. A typed service is marked, since it isn't one we list. */
const RequestServiceBadges = ({ category, services, customService }: RequestServiceBadgesProps) => {
  if (!category && !services.length && !customService) return null
  return (
    <div className="flex flex-wrap gap-1.5">
      {category !== undefined && (
        <Badge variant="outline">{category ?? "Not listed"}</Badge>
      )}
      {services.map((service) => (
        <Badge key={service} variant="secondary">{service}</Badge>
      ))}
      {customService && (
        <Badge variant="secondary" title="Not one of our listed services">
          {customService} <span className="font-normal text-hw-grey-500">· other</span>
        </Badge>
      )}
    </div>
  )
}

export default RequestServiceBadges
