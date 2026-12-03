"use client"

import { Lightbulb } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useUnlistedServices } from "@/hooks/admin/use-requests"
import { formatActivityDate } from "@/lib/format"

/**
 * What customers typed for services we don't list, most asked for first. The ones that keep coming up are the
 * services to add next: open a request and move it (and the others with the same name) onto a listed service.
 */
const UnlistedServices = ({ onSearch }: { onSearch: (name: string) => void }) => {
  const { data, isPending, isError } = useUnlistedServices()
  if (isError || (!isPending && !data?.length)) return null

  return (
    <Card className="flex flex-col gap-3 rounded-xl p-4">
      <div className="flex items-start gap-2">
        <Lightbulb className="mt-0.5 size-4 shrink-0 text-hw-secondary" />
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-semibold text-hw-grey-900">Services customers asked for</span>
          <span className="text-xs text-hw-grey-500">
            Click one to see its requests, then open a request and move it to a listed service.
          </span>
        </div>
      </div>
      {isPending ? (
        <Skeleton className="h-16 rounded-lg" />
      ) : (
        <ul className="flex flex-wrap gap-2">
          {data.map(({ name, category, count, latest }) => (
            <li key={`${name}-${category ?? "none"}`}>
              <button
                type="button"
                onClick={() => onSearch(name)}
                title={`Latest ${formatActivityDate(latest)}`}
                className="flex items-center gap-2 rounded-lg border border-hw-border px-3 py-2 text-left text-sm outline-none hover:bg-hw-grey-50 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex flex-col">
                  <span className="font-medium text-hw-grey-900">{name}</span>
                  <span className="text-xs text-hw-grey-500">{category ?? "Not listed"}</span>
                </span>
                <Badge variant="secondary" className="tabular-nums">{count}</Badge>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default UnlistedServices
