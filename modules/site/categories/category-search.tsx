"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { MapPin, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { InputGroupAddon } from "@/components/ui/input-group"
import { useArtisans, useCategories } from "@/hooks/account/use-marketplace"
import { useAccountProfile } from "@/hooks/site/use-auth"
import { authDialog } from "@/hooks/site/use-auth-dialog"
import { cn } from "cn"
import { NIGERIAN_STATES } from "@/lib/locations"
import { ACCOUNT_ROUTES } from "@/lib/routes"
import { categoryHref } from "@/modules/site/categories-details/data"
import { matchSuggestions, popularCategories, searchIndex, type SearchSuggestion } from "./search"

// The inputs sit inside the white search bar, so they drop their own border and focus ring
const BARE_INPUT = "h-12 border-0 shadow-none has-[[data-slot=input-group-control]:focus-visible]:ring-0 has-[[data-slot=input-group-control]:focus-visible]:border-0"

/** Signed out, posting a request starts with signing in, then lands on the form */
const PostRequestButton = () => {
  const profile = useAccountProfile()
  return profile ? (
    <Button size="sm" render={<Link href={ACCOUNT_ROUTES.customerNewRequest} />} nativeButton={false}>
      Post a request
    </Button>
  ) : (
    <Button size="sm" onClick={() => authDialog.login({ next: ACCOUNT_ROUTES.customerNewRequest })}>
      Post a request
    </Button>
  )
}

/** Finds a service or category in the live catalogue and opens its page, in the chosen state */
export const CategorySearch = () => {
  const router = useRouter()
  const categories = useCategories()
  const artisans = useArtisans()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [state, setState] = useState<string | null>(null)

  const index = useMemo(() => searchIndex(categories.data), [categories.data])
  const suggestions = useMemo(() => matchSuggestions(index, query), [index, query])
  const popular = useMemo(() => popularCategories(artisans.data, categories.data, state), [artisans.data, categories.data, state])
  const typed = query.trim() !== ""

  const go = ({ slug, serviceId }: SearchSuggestion) => router.push(categoryHref(slug, { serviceId, state }))

  // The Search button picks the best match; with none, the list stays open to offer posting a request
  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (suggestions[0]) go(suggestions[0])
    else if (typed) setOpen(true)
  }

  return (
    <div className="flex w-full flex-col items-center">
      <form
        role="search"
        onSubmit={submit}
        className="mb-10 grid w-full grid-cols-1 items-center gap-1 rounded-[20px] bg-primary-white p-2 text-left text-primary-text 425xl:max-w-[90%] sm:max-w-full md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)_auto] md:rounded-full md:px-4"
      >
        <Combobox
          items={suggestions}
          filter={null}
          autoHighlight
          inputValue={query}
          onInputValueChange={(value) => {
            setQuery(value)
            setOpen(value.trim() !== "")
          }}
          open={open && typed}
          onOpenChange={setOpen}
          value={null}
          onValueChange={(selected: SearchSuggestion | null) => selected && go(selected)}
          itemToStringLabel={(item: SearchSuggestion) => item.label}
        >
          <ComboboxInput
            aria-label="What are you looking for?"
            placeholder="e.g. plumber, tailor, cleaner"
            showTrigger={false}
            className={cn(BARE_INPUT, "md:border-r md:border-r-hw-grey-200 md:rounded-none")}
          >
            <InputGroupAddon align="inline-start">
              <Search className="text-[#858585]" />
            </InputGroupAddon>
          </ComboboxInput>
          <ComboboxContent className="min-w-72">
            <ComboboxEmpty className="flex-col items-center gap-2 px-3 py-4">
              <span>Nothing called &ldquo;{query.trim()}&rdquo; yet.</span>
              <span className="text-xs">Describe the job in a request and artisans will send you offers.</span>
              <PostRequestButton />
            </ComboboxEmpty>
            <ComboboxList>
              {(item: SearchSuggestion) => (
                <ComboboxItem key={item.key} value={item} className="flex-col items-start gap-0">
                  <span className="font-medium">{item.label}</span>
                  <span className="text-xs text-muted-foreground">{item.detail}</span>
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>

        <Combobox items={NIGERIAN_STATES} autoHighlight value={state} onValueChange={(value: string | null) => setState(value)}>
          <ComboboxInput aria-label="State" placeholder="All of Nigeria" showTrigger={!state} showClear={!!state} className={BARE_INPUT}>
            <InputGroupAddon align="inline-start">
              <MapPin className="text-[#858585]" />
            </InputGroupAddon>
          </ComboboxInput>
          <ComboboxContent>
            <ComboboxEmpty>No state by that name.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>

        <button
          type="submit"
          className="h-11 cursor-pointer rounded-[20px] bg-secondary-orange px-6 text-sm font-extrabold tracking-wide text-primary-white sm:rounded-full lg:px-8 lg:text-base"
        >
          Search
        </button>
      </form>

      <div className="flex w-full flex-col items-start justify-center text-primary-white md:max-w-[80%] md:flex-row">
        <h2 className="mb-4 flex w-full flex-nowrap items-center justify-center gap-1.5 rounded-full p-0.5 px-1 md:max-w-[20%] md:justify-end lg:mb-0 lg:py-2.5">
          <span className="inline-flex size-1.5 shrink-0 rounded-full bg-[#F5B946] lg:size-3" />
          <span className="text-[.75rem] font-semibold md:text-sm">Popular{state ? ` in ${state}` : ""}</span>
        </h2>
        <ul className="flex w-full flex-wrap justify-center gap-2 text-[.75rem] font-medium md:max-w-[80%] md:text-sm">
          {popular.map(({ slug, name, count }, i) => (
            <li key={slug}>
              <Link
                href={categoryHref(slug, { state })}
                className={cn(
                  "inline-flex rounded-full px-2.5 py-1 transition-colors lg:px-5 lg:py-2.5",
                  i === 0 ? "bg-secondary-orange hover:bg-secondary-orange/90" : "border-[1.5px] border-dashed border-primary-white hover:bg-white/10",
                )}
              >
                {name}
                {count !== null && <span className="ml-1.5 opacity-80">{count}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
