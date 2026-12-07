import { filterArtisans } from "@/lib/marketplace"
import type { PublicArtisan, ServiceCategory } from "@/types/account/marketplace"
import { CATEGORY_LINKS, categorySlug } from "@/modules/site/categories-details/data"

export interface SearchSuggestion {
  key: string
  label: string
  /** The category it belongs to, or "Category" */
  detail: string
  slug: string
  serviceId: number | null
}

const MAX_SUGGESTIONS = 8

/** Every category and service a visitor can search for; a service listed in several categories goes to the first one */
export const searchIndex = (categories: ServiceCategory[] | undefined): SearchSuggestion[] => {
  // Until the catalogue loads, the site's own category list still finds categories
  const source = categories?.length ? categories : CATEGORY_LINKS.map(({ name }, id) => ({ id, name, service: [] }))
  const index: SearchSuggestion[] = []
  const seen = new Set<number>()

  for (const category of source) {
    const slug = categorySlug(category.name)
    if (!slug) continue
    index.push({ key: `category-${slug}`, label: category.name, detail: "Category", slug, serviceId: null })
    for (const service of category.service) {
      if (seen.has(service.id)) continue
      seen.add(service.id)
      index.push({ key: `service-${service.id}`, label: service.name, detail: category.name, slug, serviceId: service.id })
    }
  }
  return index
}

/** Matches on every word typed; names that start with the search come first */
export const matchSuggestions = (index: SearchSuggestion[], query: string) => {
  const search = query.trim().toLowerCase()
  if (!search) return []
  const terms = search.split(/\s+/)
  const matches = index.filter(({ label, detail }) => {
    const text = `${label} ${detail}`.toLowerCase()
    return terms.every((term) => text.includes(term))
  })
  const rank = ({ label }: SearchSuggestion) => (label.toLowerCase().startsWith(search) ? 0 : label.toLowerCase().includes(search) ? 1 : 2)
  return matches.sort((a, b) => rank(a) - rank(b)).slice(0, MAX_SUGGESTIONS)
}

export interface PopularCategory {
  slug: string
  name: string
  /** Approved artisans in it (in the chosen state); null while that isn't known */
  count: number | null
}

const POPULAR_COUNT = 5

/** The categories with the most approved artisans; the first few categories while that isn't known */
export const popularCategories = (artisans: PublicArtisan[] | undefined, categories: ServiceCategory[] | undefined, state: string | null): PopularCategory[] => {
  const fallback = CATEGORY_LINKS.slice(0, POPULAR_COUNT).map(({ id, name }) => ({ slug: id, name, count: null }))
  if (!artisans || !categories) return fallback

  const counted = CATEGORY_LINKS.map(({ id, name }) => ({
    slug: id,
    name,
    count: filterArtisans(artisans, categories, { query: "", category: name, state }).length,
  }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, POPULAR_COUNT)

  return counted.length ? counted : fallback
}
