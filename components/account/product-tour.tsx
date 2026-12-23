"use client"

import { useCallback, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { driver, type DriveStep, type PopoverDOM } from "driver.js"
import { toast } from "sonner"
import "driver.js/dist/driver.css"
import { SWITCH_PARAM } from "@/lib/sides"
import { accountTourStore, seenToursQuery, type TourStore } from "@/services/account/tours"

export interface TourStep {
  /** CSS selector of what to point at; leave out for a centred message */
  element?: string
  title: string
  description: string
}

interface ProductTourProps {
  /** e.g. "customer" or "artisan"; one "seen" flag per tour and account, kept by the API */
  id: string
  steps: TourStep[]
  /** Only start on its own on this page (the dashboard home), so deep links aren't interrupted */
  autoStartPath: string
  /** False while the tour wouldn't make sense yet, e.g. an artisan still under review */
  enabled?: boolean
  /** False: only starts when asked (a button, or `?tour=` in the address) */
  autoStart?: boolean
  /** Which session keeps the "seen" flag; the customer/artisan one by default */
  store?: TourStore
  /** Roomier cards, for tours with longer explanations */
  wide?: boolean
}

const START_EVENT = "hw:start-tour"
/** `?tour=<id>` starts that tour once the page has loaded, for a tour that lives on another page */
export const TOUR_PARAM = "tour"
const storageKey = (id: string, store: TourStore) => `hw_tour_${id}_${store.userId() ?? "anon"}`

/** Shows the tour again, from Help & Support for example */
export const startProductTour = (id: string) => window.dispatchEvent(new CustomEvent(START_EVENT, { detail: id }))

/** A link that opens `path` and starts the tour there */
export const tourHref = (path: string, id: string) => `${path}?${TOUR_PARAM}=${encodeURIComponent(id)}`

/** Visible on screen? A collapsed mobile sidebar's links exist in the DOM but aren't shown */
const isVisible = (selector: string) => {
  const element = document.querySelector(selector)
  if (!element) return false
  const { width, height } = element.getBoundingClientRect()
  return width > 0 && height > 0
}

/** "Skip tour" in the first card's footer, where Back would do nothing */
const addSkipButton = (popover: PopoverDOM, skip: () => void) => {
  const button = document.createElement("button")
  button.type = "button"
  button.textContent = "Skip Tour"
  button.className = "hw-tour-skip"
  button.addEventListener("click", skip)
  popover.footerButtons.prepend(button)
}

/** Steps whose target isn't visible become centred messages instead of pointing at nothing */
const toDriveSteps = (steps: TourStep[]): DriveStep[] =>
  steps.map(({ element, title, description }, index) => ({
    element: element && isVisible(element) ? element : undefined,
    popover:
      index === 0 && steps.length > 1
        ? {
            title,
            description,
            showButtons: ["next", "close"],
            onPopoverRender: (popover, { driver: tour }) => addSkipButton(popover, () => tour.destroy()),
          }
        : { title, description },
  }))

/**
 * A first-visit walkthrough of the dashboard: dims the page and explains one part at a time.
 * Starts once per account: finishing or skipping it is saved on the account (so other browsers and devices
 * don't show it again) and in this browser (so it stays off even if saving fails).
 */
const ProductTour = ({ id, steps, autoStartPath, enabled = true, autoStart = true, store = accountTourStore, wide = false }: ProductTourProps) => {
  const pathname = usePathname()
  const running = useRef(false)
  const queryClient = useQueryClient()
  const onHome = enabled && autoStart && pathname === autoStartPath
  // Only asked on the dashboard home, where the tour can start on its own
  const { data: seenTours } = useQuery({ ...seenToursQuery(store), enabled: onHome })

  const start = useCallback(() => {
    if (running.current) return
    running.current = true
    const tour = driver({
      steps: toDriveSteps(steps),
      showProgress: true,
      progressText: "{{current}} of {{total}}",
      nextBtnText: "Next",
      prevBtnText: "Back",
      doneBtnText: "Got It",
      closeBtnLabel: "Skip Tour",
      popoverClass: wide ? "hw-tour hw-tour-wide" : "hw-tour",
      overlayOpacity: 0.55,
      stagePadding: 6,
      stageRadius: 10,
      // Skipped or closed before the end: they'd miss the last card, which says where to find the tour again
      onDestroyStarted: (_element, _step, { driver: tour }) => {
        if (tour.hasNextStep()) toast("You can take the tour again anytime from Help & Support.")
        tour.destroy()
      },
      onDestroyed: () => {
        running.current = false
        window.localStorage.setItem(storageKey(id, store), "seen")
        store
          .markSeen(id)
          .then(({ seen }) => queryClient.setQueryData(store.queryKey, { seen }))
          .catch(() => {})
      },
    })
    tour.drive()
  }, [id, steps, queryClient, store, wide])

  // First visit to the dashboard home, on a new account
  useEffect(() => {
    // Being asked about their other side (`SideManager`): the tour can wait for the next visit
    if (new URLSearchParams(window.location.search).has(SWITCH_PARAM)) return
    if (new URLSearchParams(window.location.search).has(TOUR_PARAM)) return
    if (!onHome || !seenTours || seenTours.seen.includes(id) || window.localStorage.getItem(storageKey(id, store))) return
    // Let the page and sidebar settle so targets have their final position
    const timer = window.setTimeout(start, 800)
    return () => window.clearTimeout(timer)
  }, [onHome, seenTours, id, start, store])

  // Sent here from another page to take this tour (`tourHref`)
  useEffect(() => {
    if (!enabled) return
    const params = new URLSearchParams(window.location.search)
    if (params.get(TOUR_PARAM) !== id) return
    // The address is tidied when the tour starts, so a re-render before then doesn't lose the request
    const timer = window.setTimeout(() => {
      params.delete(TOUR_PARAM)
      const query = params.toString()
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${query ? `?${query}` : ""}`)
      start()
    }, 800)
    return () => window.clearTimeout(timer)
  }, [enabled, id, pathname, start])

  // "Take the tour" from anywhere in the dashboard
  useEffect(() => {
    const onStart = (event: Event) => {
      if (enabled && (event as CustomEvent<string>).detail === id) start()
    }
    window.addEventListener(START_EVENT, onStart)
    return () => window.removeEventListener(START_EVENT, onStart)
  }, [enabled, id, start])

  return null
}

export default ProductTour

/** Selector for a sidebar link, by its route */
export const navTarget = (href: string) => `[data-tour-nav="${href}"]`
