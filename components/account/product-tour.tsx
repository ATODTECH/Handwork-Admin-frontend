"use client"

import { useCallback, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { driver, type DriveStep } from "driver.js"
import "driver.js/dist/driver.css"
import { accountSession } from "@/lib/auth/session"

export interface TourStep {
  /** CSS selector of what to point at; leave out for a centred message */
  element?: string
  title: string
  description: string
}

interface ProductTourProps {
  /** e.g. "customer" or "artisan"; one "seen" flag per tour and account */
  id: string
  steps: TourStep[]
  /** Only start on its own on this page (the dashboard home), so deep links aren't interrupted */
  autoStartPath: string
  /** False while the tour wouldn't make sense yet, e.g. an artisan still under review */
  enabled?: boolean
}

const START_EVENT = "hw:start-tour"
const storageKey = (id: string) => `hw_tour_${id}_${accountSession.getUserId() ?? "anon"}`

/** Shows the tour again, from Help & support for example */
export const startProductTour = (id: string) => window.dispatchEvent(new CustomEvent(START_EVENT, { detail: id }))

/** Visible on screen? A collapsed mobile sidebar's links exist in the DOM but aren't shown */
const isVisible = (selector: string) => {
  const element = document.querySelector(selector)
  if (!element) return false
  const { width, height } = element.getBoundingClientRect()
  return width > 0 && height > 0
}

/** Steps whose target isn't visible become centred messages instead of pointing at nothing */
const toDriveSteps = (steps: TourStep[]): DriveStep[] =>
  steps.map(({ element, title, description }) => ({
    element: element && isVisible(element) ? element : undefined,
    popover: { title, description },
  }))

/**
 * A first-visit walkthrough of the dashboard: dims the page and explains one part at a time.
 * Remembered per account in this browser once finished or skipped.
 */
const ProductTour = ({ id, steps, autoStartPath, enabled = true }: ProductTourProps) => {
  const pathname = usePathname()
  const running = useRef(false)

  const start = useCallback(() => {
    if (running.current) return
    running.current = true
    const tour = driver({
      steps: toDriveSteps(steps),
      showProgress: true,
      progressText: "{{current}} of {{total}}",
      nextBtnText: "Next",
      prevBtnText: "Back",
      doneBtnText: "Got it",
      closeBtnLabel: "Skip tour",
      popoverClass: "hw-tour",
      overlayOpacity: 0.55,
      stagePadding: 6,
      stageRadius: 10,
      onDestroyed: () => {
        running.current = false
        window.localStorage.setItem(storageKey(id), "seen")
      },
    })
    tour.drive()
  }, [id, steps])

  // First visit to the dashboard home
  useEffect(() => {
    if (!enabled || pathname !== autoStartPath || window.localStorage.getItem(storageKey(id))) return
    // Let the page and sidebar settle so targets have their final position
    const timer = window.setTimeout(start, 800)
    return () => window.clearTimeout(timer)
  }, [enabled, pathname, autoStartPath, id, start])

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
