import Link from "next/link"
import { ArrowRight, BadgeCheck, FileText, MapPin, Star } from "lucide-react"
import { cn } from "cn"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { initials } from "@/lib/format"
import { formatLocation } from "@/lib/locations"
import { artisanName, priceRange } from "@/lib/marketplace"
import { reviewCountLabel } from "@/lib/reviews"
import { customerArtisanRoute, requestQuoteRoute } from "@/lib/routes"
import type { PublicArtisan } from "@/types/account/marketplace"

export const VerifiedBadge = ({ label = "Verified" }: { label?: string }) => (
  <Badge className="bg-[#E7F6EC] text-hw-text-green-solid">
    <BadgeCheck />
    {label}
  </Badge>
)

/** A square-cornered portrait, as on the artisan cards and profile */
export const ArtisanPortrait = ({ artisan, className }: { artisan: PublicArtisan, className?: string }) => (
  <Avatar className={cn("rounded-lg! after:rounded-lg!", className)}>
    {artisan.profile_image && <AvatarImage src={artisan.profile_image} alt="" className="rounded-lg object-cover" />}
    <AvatarFallback className="rounded-lg bg-[#E9EBF3] font-semibold text-hw-secondary">{initials(artisanName(artisan))}</AvatarFallback>
  </Avatar>
)

/** "★ 4.9 (86 reviews)", or "New" before any verified review */
export const ArtisanRating = ({ artisan, className }: { artisan: PublicArtisan, className?: string }) => {
  const summary = artisan.review_summary
  if (!summary) return null
  return (
    <span className={cn("flex items-center gap-1.5 text-xs text-hw-grey-500", className)}>
      <Star className="size-3.5 fill-[#F5B400] text-[#F5B400]" />
      {summary.average === null ? (
        "No reviews yet"
      ) : (
        <>
          <span className="text-sm font-semibold text-hw-grey-900">{summary.average.toFixed(1)}</span>({reviewCountLabel(summary.count)})
        </>
      )}
    </span>
  )
}

/** One approved artisan in the results: who, how they're rated, what they do and charge, then quote or profile */
const ArtisanCard = ({ artisan }: { artisan: PublicArtisan }) => {
  const { skill } = artisan
  const name = artisanName(artisan)
  const trade = skill?.services[0]?.name
  const location = formatLocation(artisan)

  return (
    <Card className="flex flex-col gap-4 rounded-xl p-5 shadow-none ring-black/10 transition-shadow hover:shadow-md">
      <Link href={customerArtisanRoute(artisan.id)} className="flex items-center gap-3 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-hw-primary/50">
        <ArtisanPortrait artisan={artisan} className="size-14!" />
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="flex items-center gap-1.5">
            <span className="truncate text-base font-semibold text-secondary-blue">{name}</span>
            <BadgeCheck className="size-4 shrink-0 text-hw-text-green-solid" aria-label="Verified" />
          </span>
          {trade && <span className="truncate text-xs text-hw-grey-500">{trade}</span>}
        </span>
      </Link>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <ArtisanRating artisan={artisan} />
        {artisan.review_summary && location && <span className="h-4 w-px bg-hw-grey-300" aria-hidden />}
        {location && (
          <span className="flex items-center gap-1 text-xs text-hw-grey-500">
            <MapPin className="size-3.5 shrink-0" />
            {location}
          </span>
        )}
      </div>

      {skill?.description && <p className="line-clamp-2 text-sm leading-relaxed text-hw-grey-700">{skill.description}</p>}
      {skill && <p className="mt-auto text-base font-medium text-hw-grey-900 tabular-nums">{priceRange(skill)}</p>}

      <div className="grid grid-cols-2 gap-3 border-t border-black/10 pt-4">
        {skill ? (
          <Button variant="ghost" className="text-hw-grey-900!" render={<Link href={requestQuoteRoute(artisan.id)} />} nativeButton={false}>
            <FileText data-icon="inline-start" />
            Request a quote
          </Button>
        ) : (
          <span />
        )}
        <Button
          variant="secondary"
          className="bg-[#F0F3FF]! text-hw-primary! hover:bg-[#E4E9FF]!"
          render={<Link href={customerArtisanRoute(artisan.id)} />}
          nativeButton={false}
        >
          View profile
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
    </Card>
  )
}

export default ArtisanCard
