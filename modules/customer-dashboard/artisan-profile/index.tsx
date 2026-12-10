"use client"

import Link from "next/link"
import { BadgeCheck, MapPin, Star, UserRoundX } from "lucide-react"
import PageBreadcrumb from "@/components/account/page-breadcrumb"
import ReportButton from "@/components/account/reports/report-dialog"
import ProviderReviewsSection from "@/components/account/reviews/provider-reviews-section"
import EmptyState from "@/components/account/empty-state"
import QueryContent from "@/components/account/query-content"
import SectionCard from "@/components/account/section-card"
import { ArtisanPortrait } from "@/components/shared/artisan-card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useArtisan } from "@/hooks/account/use-marketplace"
import { isApiError } from "@/lib/http/errors"
import { formatLocation } from "@/lib/locations"
import { reviewCountLabel } from "@/lib/reviews"
import { artisanName } from "@/lib/marketplace"
import { ACCOUNT_ROUTES } from "@/lib/routes"
import type { PublicArtisan } from "@/types/account/marketplace"
import BookingForm from "./booking-form"

// `!`: this project's `cn` doesn't merge Tailwind classes
const sectionClass = "rounded-xl! ring-black/10!"
const sectionTitleClass = "text-xl! text-secondary-blue!"

const ProfileSkeleton = () => (
  <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading">
    <Skeleton className="h-40 rounded-[18px]" />
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)]">
      <Skeleton className="h-[32rem] rounded-xl" />
      <Skeleton className="h-[36rem] rounded-xl" />
    </div>
  </div>
)

const HeroStat = ({ icon, value, label }: { icon: React.ReactNode, value: string, label: string }) => (
  <div className="flex flex-col gap-1">
    <span className="flex items-center gap-1.5 text-base font-semibold text-secondary-blue">
      {icon}
      {value}
    </span>
    <span className="text-xs text-hw-grey-500">{label}</span>
  </div>
)

/** Portrait, name, trade, and how they're rated and where they're based */
const ProfileHero = ({ artisan }: { artisan: PublicArtisan }) => {
  const name = artisanName(artisan)
  const trade = artisan.skill?.services[0]?.name
  const location = formatLocation(artisan)
  const summary = artisan.review_summary

  return (
    <section className="flex flex-col gap-5 rounded-[18px] bg-[#FCE9E1] p-5 sm:flex-row sm:items-center sm:p-6">
      <ArtisanPortrait artisan={artisan} className="size-24! border-4 border-white text-2xl shadow-sm sm:size-28!" />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
        <span className="flex items-center gap-1.5 rounded-full bg-[#E7F6EC] px-2.5 py-1 text-xs font-medium text-hw-text-green-solid">
          <BadgeCheck className="size-3.5" />
          Verified artisan
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-[#19214D] sm:text-[28px]">{name}</h1>
        {trade && <p className="text-sm text-hw-grey-700">{trade}</p>}
      </div>
      <div className="flex flex-col items-start gap-3 sm:items-end">
        {(summary || location) && (
          <div className="flex items-center gap-5 rounded-xl bg-white/80 px-4 py-3">
            {summary && (
              <HeroStat
                icon={<Star className="size-4 fill-[#F5B400] text-[#F5B400]" />}
                value={summary.average === null ? "New" : summary.average.toFixed(1)}
                label={summary.average === null ? "No reviews yet" : reviewCountLabel(summary.count)}
              />
            )}
            {summary && location && <span className="h-9 w-px bg-black/10" aria-hidden />}
            {location && <HeroStat icon={<MapPin className="size-4 text-hw-grey-500" />} value={location} label="Based in" />}
          </div>
        )}
        <ReportButton target={{ type: "USER", id: artisan.id }} subject={name} />
      </div>
    </section>
  )
}

const ArtisanDetails = ({ artisan }: { artisan: PublicArtisan }) => {
  const { skill } = artisan
  const name = artisanName(artisan)

  return (
    <div className="flex min-w-0 flex-col gap-5">
      {skill?.description && (
        <SectionCard title={`About ${artisan.first_name}`} className={sectionClass} titleClassName={sectionTitleClass}>
          <p className="text-sm leading-relaxed whitespace-pre-line text-hw-grey-700">{skill.description}</p>
        </SectionCard>
      )}

      {!!skill?.services.length && (
        <SectionCard title="Services offered" className={sectionClass} titleClassName={sectionTitleClass}>
          <ul className="flex flex-wrap gap-2">
            {skill.services.map(({ id, name: service }) => (
              <li key={id} className="rounded-full bg-[#F0F3FF] px-3 py-1.5 text-xs font-medium text-secondary-blue">
                {service}
              </li>
            ))}
          </ul>
        </SectionCard>
      )}

      {!!skill?.images.length && (
        <SectionCard title="Past jobs" className={sectionClass} titleClassName={sectionTitleClass}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {skill.images.map(({ url }, index) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" className="block aspect-[4/3] overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element -- public storage URL, not a configured image host */}
                <img src={url} alt={`Work by ${name}, photo ${index + 1}`} className="size-full object-cover transition-transform hover:scale-105" />
              </a>
            ))}
          </div>
        </SectionCard>
      )}

      <ProviderReviewsSection providerId={artisan.id} className={sectionClass} titleClassName={sectionTitleClass} />
    </div>
  )
}

/** An approved artisan's public profile, with the form to book them */
const ArtisanProfile = ({ id }: { id: string }) => {
  const { data: artisan, isPending, isError, error, refetch } = useArtisan(id)
  // The API answers 404 for artisans who aren't approved (or don't exist)
  const notFound = isError && isApiError(error) && error.status === 404

  return (
    <>
      <PageBreadcrumb parent={{ label: "Find an artisan", href: ACCOUNT_ROUTES.customerArtisans }} current="Artisan profile" />
      {notFound ? (
        <EmptyState
          icon={UserRoundX}
          title="This artisan isn't available"
          description="They may not be verified yet, or their profile was removed."
          action={
            <Button render={<Link href={ACCOUNT_ROUTES.customerArtisans} />} nativeButton={false}>
              Find another artisan
            </Button>
          }
        />
      ) : (
        <QueryContent isPending={isPending} isError={isError} onRetry={refetch} isEmpty={!artisan} empty={null} skeleton={<ProfileSkeleton />}>
          {artisan && (
            <>
              <ProfileHero artisan={artisan} />
              <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)]">
                <ArtisanDetails artisan={artisan} />
                <SectionCard
                  title={`Book ${artisan.first_name}`}
                  description={`Tell ${artisan.first_name} about the job. They'll reply with a final price, and nothing is agreed until you accept it.`}
                  className={`lg:sticky lg:top-24 ${sectionClass}`}
                  titleClassName={sectionTitleClass}
                >
                  <BookingForm artisan={artisan} />
                </SectionCard>
              </div>
            </>
          )}
        </QueryContent>
      )}
    </>
  )
}

export default ArtisanProfile
