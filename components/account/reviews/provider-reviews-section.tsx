"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import SectionCard from "@/components/account/section-card"
import { ListSkeleton } from "@/components/account/query-content"
import { Button } from "@/components/ui/button"
import { useProviderReviews } from "@/hooks/account/use-reviews"
import { reviewCountLabel, reviewStats } from "@/lib/reviews"
import ReviewCard from "./review-card"

const FIRST_PAGE = 3

interface ProviderReviewsSectionProps {
  providerId: string
  className?: string
  titleClassName?: string
}

/** A provider's reviews on their public profile, with the average in the corner; hidden while there are none */
const ProviderReviewsSection = ({ providerId, className, titleClassName }: ProviderReviewsSectionProps) => {
  const { data = [], isPending } = useProviderReviews(providerId)
  const [showAll, setShowAll] = useState(false)
  const title = "Ratings and reviews"
  if (isPending) {
    return (
      <SectionCard title={title} className={className} titleClassName={titleClassName}>
        <ListSkeleton rows={2} />
      </SectionCard>
    )
  }
  if (!data.length) return null
  const stats = reviewStats(data)
  const shown = showAll ? data : data.slice(0, FIRST_PAGE)

  return (
    <SectionCard
      title={title}
      className={className}
      titleClassName={titleClassName}
      action={
        stats.average !== null && (
          <span className="flex items-center gap-1.5 text-xs text-hw-grey-500">
            <Star className="size-4 fill-[#F5B400] text-[#F5B400]" />
            <span className="text-sm font-semibold text-hw-grey-900">{stats.average.toFixed(1)} out of 5</span>· {reviewCountLabel(stats.count)}
          </span>
        )
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col divide-y divide-hw-grey-200 border-t border-hw-grey-200">
          {shown.map((review) => (
            <ReviewCard key={review.id} review={review} className="py-4 last:pb-0" />
          ))}
        </div>
        {data.length > FIRST_PAGE && (
          <Button variant="outline" className="w-fit" onClick={() => setShowAll((all) => !all)}>
            {showAll ? "Show fewer" : `Show all ${data.length} reviews`}
          </Button>
        )}
        <p className="text-xs text-hw-grey-500">Only customers who paid for a job through Handwork Expert can review it.</p>
      </div>
    </SectionCard>
  )
}

export default ProviderReviewsSection
