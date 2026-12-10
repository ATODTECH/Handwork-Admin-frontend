"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { MapPin, Search, SearchX, ShieldCheck } from "lucide-react"
import { findArtisanHero } from "@/assets/site"
import EmptyState from "@/components/account/empty-state"
import QueryContent from "@/components/account/query-content"
import ArtisanCard from "@/components/shared/artisan-card"
import ChipFilter from "@/components/shared/chip-filter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { useArtisans, useCategories } from "@/hooks/account/use-marketplace"
import { NIGERIAN_STATES } from "@/lib/locations"
import { ARTISAN_SORTS, filterArtisans, hasFilters, NO_FILTERS, sortArtisans, type ArtisanFilters, type ArtisanSort } from "@/lib/marketplace"
import PostRequestPrompt from "../post-request-prompt"

// Base UI's Select can't hold an empty value, so "anywhere" travels as this
const ANYWHERE = "anywhere"
const LOCATION_ITEMS = [{ value: ANYWHERE, label: "Anywhere in Nigeria" }, ...NIGERIAN_STATES.map((state) => ({ value: state, label: `${state}, Nigeria` }))]

const ResultsSkeleton = () => (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-busy="true" aria-label="Loading">
    {Array.from({ length: 6 }, (_, i) => (
      <Skeleton key={i} className="h-72 rounded-xl" />
    ))}
  </div>
)

const Hero = () => (
  <section className="flex overflow-hidden rounded-[18px] bg-[#FCE9E1]">
    <div className="flex flex-1 flex-col items-start gap-2.5 px-6 py-7 sm:px-8">
      <span className="flex items-center gap-1.5 rounded-full bg-[#F8D5C7] px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#74321F] uppercase">
        <ShieldCheck className="size-3.5" />
        Verified artisans
      </span>
      <h1 className="text-3xl font-bold tracking-tight text-[#19214D] sm:text-[46px] sm:leading-[52px]">Find an Artisan</h1>
      <p className="max-w-md text-[15px] leading-relaxed text-[#453F48]">
        Every artisan here has been checked by our team. Pick one to see their work and book them.
      </p>
    </div>
    <div className="relative hidden w-[38%] max-w-md shrink-0 md:block">
      <Image src={findArtisanHero} alt="" fill priority sizes="(min-width: 768px) 30vw, 0px" className="object-cover" />
    </div>
  </section>
)

/** Browse approved artisans by name or trade, category and state */
const FindArtisan = ({ initialCategory }: { initialCategory?: string }) => {
  const artisans = useArtisans()
  const categories = useCategories()
  const [filters, setFilters] = useState<ArtisanFilters>({ ...NO_FILTERS, category: initialCategory ?? null })
  const [sort, setSort] = useState<ArtisanSort>("rating")
  const resultsRef = useRef<HTMLElement>(null)
  const update = (patch: Partial<ArtisanFilters>) => setFilters((current) => ({ ...current, ...patch }))

  const results = sortArtisans(filterArtisans(artisans.data ?? [], categories.data ?? [], filters), sort)
  const filtered = hasFilters(filters)
  const categoryOptions = (categories.data ?? []).map(({ name }) => ({ value: name, label: name }))
  const where = filters.state ? `${filters.state}, Nigeria` : "Nigeria"

  return (
    <>
      <Hero />

      <div className="flex flex-col gap-4">
        {/* Results update as you type; the button just takes you to them */}
        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault()
            resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
          className="flex flex-col gap-2 rounded-xl border border-black/10 bg-white p-2 sm:flex-row sm:items-center"
        >
          <label className="flex min-w-0 flex-1 items-center gap-2.5 px-3">
            <Search className="size-5 shrink-0 text-hw-grey-500" />
            <span className="sr-only">Search artisans</span>
            <Input
              type="search"
              value={filters.query}
              onChange={(event) => update({ query: event.target.value })}
              placeholder="Search by trade, service, or name"
              className="h-11! border-0! bg-transparent! px-0! shadow-none! focus-visible:ring-0!"
            />
          </label>
          <span className="hidden h-6 w-px bg-black/10 sm:block" aria-hidden />
          <Select
            items={LOCATION_ITEMS}
            value={filters.state ?? ANYWHERE}
            onValueChange={(next) => update({ state: next === ANYWHERE ? null : (next as string) })}
          >
            <SelectTrigger aria-label="Location" className="h-11! w-full! border-0! px-3! shadow-none! sm:w-60!">
              <MapPin className="size-5 text-hw-grey-500" />
              <SelectValue className="text-hw-grey-900" />
            </SelectTrigger>
            <SelectContent>
              {LOCATION_ITEMS.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button type="submit" className="h-11 px-7">
            Search
          </Button>
        </form>

        <ChipFilter
          label="Category"
          allLabel="All trades"
          options={categoryOptions}
          value={filters.category}
          onChange={(category) => update({ category })}
        />
      </div>

      <section ref={resultsRef} className="flex scroll-mt-24 flex-col gap-4" aria-labelledby="results-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <h2 id="results-heading" className="text-xl font-semibold text-secondary-blue">
              {filters.state ? "Artisans near you" : "Verified artisans"}
            </h2>
            <p className="text-sm text-hw-grey-500" aria-live="polite">
              {artisans.isPending
                ? `Browse verified professionals in ${where}.`
                : `${results.length} verified ${results.length === 1 ? "professional" : "professionals"} in ${where}.`}
            </p>
          </div>
          <Select items={ARTISAN_SORTS} value={sort} onValueChange={(next) => setSort(next as ArtisanSort)}>
            <SelectTrigger aria-label="Sort artisans" className="h-9.5! bg-white! px-3! text-[13px]!">
              <span className="text-hw-grey-500">Sort by:</span>
              <SelectValue className="font-semibold text-hw-grey-900" />
            </SelectTrigger>
            <SelectContent align="end">
              {ARTISAN_SORTS.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <QueryContent
          isPending={artisans.isPending}
          isError={artisans.isError}
          onRetry={artisans.refetch}
          isEmpty={!results.length}
          skeleton={<ResultsSkeleton />}
          empty={
            <EmptyState
              icon={SearchX}
              title={filtered ? "No artisans match your search" : "No artisans yet"}
              description={filtered ? "Try another trade or area, or clear the filters." : "Verified artisans will appear here as soon as they're approved."}
              action={
                filtered && (
                  <Button variant="outline" onClick={() => setFilters(NO_FILTERS)}>
                    Clear filters
                  </Button>
                )
              }
            />
          }
        >
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((artisan) => (
              <ArtisanCard key={artisan.id} artisan={artisan} />
            ))}
          </div>
        </QueryContent>
      </section>

      <PostRequestPrompt />
    </>
  )
}

export default FindArtisan
