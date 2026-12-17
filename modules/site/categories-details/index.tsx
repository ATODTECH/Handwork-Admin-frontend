"use client"

import { useRef, useState, type FormEvent } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Search, SearchX } from "lucide-react"
import EmptyState from "@/components/account/empty-state"
import QueryContent from "@/components/account/query-content"
import ComboboxField from "@/components/form/combobox-field"
import FormField from "@/components/form/form-field"
import SubmitButton from "@/components/form/submit-button"
import ArtisanCard from "@/components/shared/artisan-card"
import { JoinNetwork } from "@/components/site/join-network"
import { Pagination } from "@/components/site/pagination"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useArtisans, useCategories } from "@/hooks/account/use-marketplace"
import { NIGERIAN_STATES } from "@/lib/locations"
import { filterArtisans } from "@/lib/marketplace"
import { CategoryHero } from "./category-hero"
import type { CategoryFilters } from "./data"

const PAGE_SIZE = 9

const STATE_OPTIONS = NIGERIAN_STATES.map((state) => ({ value: state, label: state }))

const NO_FILTERS: Required<CategoryFilters> = { query: "", serviceId: null, state: null }

const ResultsSkeleton = () => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading">
    {Array.from({ length: 6 }, (_, i) => (
      <Skeleton key={i} className="h-80 rounded-2xl bg-white" />
    ))}
  </div>
)

/** Approved artisans offering any service in one category, for visitors; booking signs them in first */
export const CategoryDetailsIndex = ({ id, category, initial = {} }: { id: string, category: string, initial?: CategoryFilters }) => {
  const artisans = useArtisans()
  const categories = useCategories()
  // What's in the form, and what the results below show: the second only follows the first on Search
  const [draft, setDraft] = useState({ ...NO_FILTERS, ...initial })
  const [applied, setApplied] = useState(draft)
  const [searching, setSearching] = useState(false)
  const resultsRef = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(1)

  const services = categories.data?.find(({ name }) => name.toLowerCase() === category.toLowerCase())?.service ?? []
  const serviceOptions = services.map(({ id: value, name: label }) => ({ value, label }))

  const inCategory = filterArtisans(artisans.data ?? [], categories.data ?? [], { query: applied.query, category, state: applied.state })
  const results = applied.serviceId ? inCategory.filter(({ skill }) => skill?.services.some(({ id }) => id === applied.serviceId)) : inCategory
  const filtered = applied.query.trim() !== "" || !!applied.serviceId || !!applied.state

  const totalPages = Math.ceil(results.length / PAGE_SIZE)
  const start = (page - 1) * PAGE_SIZE
  const visible = results.slice(start, start + PAGE_SIZE)

  const edit = (patch: Partial<CategoryFilters>) => setDraft((current) => ({ ...current, ...patch }))

  const search = async (event: FormEvent) => {
    event.preventDefault()
    if (searching) return
    setApplied(draft)
    setPage(1)
    setSearching(true)
    // Below the desktop layout the results start off screen, under the form
    if (!window.matchMedia("(min-width: 64rem)").matches) {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    // Fetch again so newly approved artisans show up
    await artisans.refetch()
    setSearching(false)
  }

  const clearFilters = () => {
    setDraft(NO_FILTERS)
    setApplied(NO_FILTERS)
    setPage(1)
  }

  return (
    <section className="w-full flex flex-col items-center relative">
      <div className="flex flex-col w-full items-center">
        <CategoryHero id={id} category={category} />

        <div className="w-full flex flex-col gap-6 relative px-4 pb-16 sm:px-16 xl:px-28 bg-site-cream">
          <form
            role="search"
            onSubmit={search}
            className="-mt-12 grid items-end gap-4 rounded-2xl bg-white p-4 shadow-xl shadow-black/10 ring-1 ring-hw-border sm:-mt-14 sm:p-5 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
          >
            <div className="sm:col-span-2 lg:col-span-1">
              <FormField
                name="category-search"
                label="Search"
                type="search"
                placeholder="Name or area, e.g. Ikeja"
                startAddon={<Search />}
                value={draft.query}
                onChange={(event) => edit({ query: event.target.value })}
              />
            </div>
            <ComboboxField
              name="category-service"
              label="Service"
              placeholder={categories.isPending ? "Loading…" : "All services"}
              disabled={categories.isPending || categories.isError}
              options={serviceOptions}
              value={draft.serviceId}
              onValueChange={(serviceId) => edit({ serviceId })}
            />
            <ComboboxField
              name="category-state"
              label="State"
              placeholder="All states"
              options={STATE_OPTIONS}
              value={draft.state}
              onValueChange={(state) => edit({ state })}
            />
            <SubmitButton
              pending={searching}
              pendingText="Searching…"
              className="h-11 min-w-36 bg-secondary-orange px-5 font-semibold text-white hover:bg-secondary-orange/90 sm:col-span-2 lg:col-span-1"
            >
              <Search data-icon="inline-start" />
              Search
            </SubmitButton>
          </form>

          <div ref={resultsRef} className="scroll-mt-28">
            <QueryContent
              isPending={searching || artisans.isPending || categories.isPending}
              isError={artisans.isError || categories.isError}
              onRetry={() => {
                void artisans.refetch()
                void categories.refetch()
              }}
              isEmpty={!results.length}
              skeleton={<ResultsSkeleton />}
              empty={
                <EmptyState
                  icon={SearchX}
                  title={filtered ? "No artisans match your search" : `No ${category} artisans yet`}
                  description={
                    filtered
                      ? "Try another service or area, or clear the filters."
                      : "We're checking new artisans all the time. Have a look at another category in the meantime."
                  }
                  action={
                    filtered ? (
                      <Button variant="outline" onClick={clearFilters}>Clear filters</Button>
                    ) : (
                      <Button variant="outline" render={<Link href="/categories" />} nativeButton={false}>All categories</Button>
                    )
                  }
                />
              }
            >
              <div className="flex flex-col gap-4">
                <div className="flex min-h-8 items-center justify-between gap-4">
                  <p className="text-sm text-hw-grey-500" aria-live="polite">
                    {results.length} verified {results.length === 1 ? "artisan" : "artisans"}
                  </p>
                  {filtered && (
                    <Button variant="link" size="sm" onClick={clearFilters}>Clear filters</Button>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {visible.map((artisan) => (
                    <ArtisanCard key={artisan.id} artisan={artisan} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className="flex w-full justify-center pt-12">
                    <Pagination page={page} totalPages={totalPages} onChange={setPage} />
                  </div>
                )}
              </div>
            </QueryContent>
          </div>
        </div>

        <JoinNetwork className="my-16 pt-36 px-4 p-16 sm:px-16 xl:px-28" />
      </div>
    </section>
  )
}

/** The category page, opened with the search the visitor chose on /categories (`?q=`, `?service=`, `?state=`) */
export const CategoryDetailsFromUrl = ({ id, category }: { id: string, category: string }) => {
  const params = useSearchParams()
  const serviceId = Number(params.get("service"))
  const state = params.get("state")
  const initial: CategoryFilters = {
    query: params.get("q") ?? "",
    serviceId: Number.isInteger(serviceId) && serviceId > 0 ? serviceId : null,
    state: state && (NIGERIAN_STATES as readonly string[]).includes(state) ? state : null,
  }
  // Keyed on the URL so a new search from the top bar starts the filters afresh
  return <CategoryDetailsIndex key={params.toString()} id={id} category={category} initial={initial} />
}
