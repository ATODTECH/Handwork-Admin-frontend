"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "cn"
import { servicesWeOffer } from "@/assets/site"

// Trades first, then what the platform does for you. Verified profiles and safe payment are in the trust factors below
const slides = [
  {
    title: "Plumbing",
    description: "Leak repairs, pipe installations, tank replacement and more.",
  },
  {
    title: "Carpentry",
    description: "Custom furniture, repairs, installations, and woodworking services.",
  },
  {
    title: "Electrical",
    description: "Wiring, lighting installation, repairs, and safety inspections.",
  },
  {
    title: "Artisans near you",
    description: "Search by state and city to find skilled people who work in your area.",
  },
  {
    title: "Requests and price quotes",
    description: "Post what you need once and compare prices from artisans who can do it.",
  },
  {
    title: "Ratings and reviews",
    description: "See what past customers say before you choose who to hire.",
  },
  {
    title: "Easy communication",
    description: "Chat with your artisan in the app, or reach our team on WhatsApp.",
  },
  {
    title: "Report a problem",
    description: "If a job goes wrong, report it and our team will step in to sort it out.",
  },
]

const AUTOPLAY_MS = 5000

const navButton = "flex items-center justify-center rounded-[5px] h-8 w-8 sm:h-11 sm:w-11 cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-secondary-blue/40"

export const ServicesWeOffer = () => {
  const [current, setCurrent] = useState(0)
  // Paused while the pointer or keyboard focus is on the slide, so it doesn't move while being read
  const [paused, setPaused] = useState(false)
  const slide = slides[current]

  const go = useCallback((step: number) => setCurrent((prev) => (prev + step + slides.length) % slides.length), [])

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Restarts whenever the slide changes, so a manual move gets a full turn too
    const timer = window.setTimeout(() => go(1), AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [current, paused, go])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What we offer"
      className="flex flex-col items-center w-full px-4 py-10 p-16 sm:px-16 xl:px-28 425xl:my-12 sm:mb-28.5 sm:mt-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setPaused(false)}
    >
      <div className="flex flex-col sm:flex-row justify-center items-center relative gap-15 w-[90%] sm:w-full mb-16 sm:mb-0">
        {/* main image */}
        <div className="hidden sm:flex w-60 425xl:w-75 sm:w-[45%] h-auto">
          <Image src={servicesWeOffer} alt="Skilled artisan at work" className="w-full h-full" />
        </div>
        {/* content */}
        <div className="flex flex-col items-start order-1 sm:order-2 w-full sm:w-[45%]">
          <h3 className="font-semibold text-xl 425xl:text-2xl sm:text-3xl text-secondary-orange mb-5 self-center sm:self-start">What We Offer</h3>
          {/* centre image */}
          <div className="flex sm:hidden self-center w-60 425xl:w-75 h-auto mb-6">
            <Image src={servicesWeOffer} alt="Skilled artisan at work" className="w-full h-full" />
          </div>
          <div
            key={current}
            aria-live={paused ? "polite" : "off"}
            className="flex min-h-36 flex-col gap-2 mb-4 sm:min-h-40 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 motion-safe:duration-500"
          >
            <h4 className="font-semibold text-lg sm:text-xl text-secondary-blue">{slide.title}</h4>
            <p className="font-normal text-sm leading-6 425xl:text-base sm:text-lg sm:leading-relaxed text-hw-grey-700">{slide.description}</p>
          </div>
          {/* Navigation */}
          <div className="flex w-full flex-wrap items-center gap-4">
            <button type="button" aria-label="Previous" className={cn(navButton, "bg-secondary-blue text-primary-white")} onClick={() => go(-1)}>
              <ArrowLeft size={20} />
            </button>
            <button type="button" aria-label="Next" className={cn(navButton, "bg-primary-white text-secondary-blue border border-secondary-blue")} onClick={() => go(1)}>
              <ArrowRight size={20} />
            </button>
            <div className="flex items-center gap-1.5 sm:ml-2">
              {slides.map(({ title }, index) => (
                <button
                  key={title}
                  type="button"
                  aria-label={`Show ${title}`}
                  aria-current={index === current}
                  onClick={() => setCurrent(index)}
                  className={cn(
                    "h-2 rounded-full transition-all cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-secondary-blue/40",
                    index === current ? "w-6 bg-secondary-orange" : "w-2 bg-secondary-blue/20 hover:bg-secondary-blue/40",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
