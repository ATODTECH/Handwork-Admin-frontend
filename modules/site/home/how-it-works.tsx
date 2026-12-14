"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  CalendarCheck, CircleCheckBig, Fan, Grid2x2, House, PaintRoller, Search, Sparkles, UserRound, Warehouse, Wrench, Zap,
} from "lucide-react"
import { cn } from "cn"
import { landingCurvedArrow, landingHowItWorks } from "@/assets/site"
import { IconTile, SectionHeading, sectionX } from "@/components/site/landing"

const steps = [
  { icon: Search, title: "Search For a Service", description: "Browse services categories and discover experts near you." },
  { icon: UserRound, title: "Choose Your Expert", description: "Explore professional profiles, portfolios, ratings and reviews." },
  { icon: CalendarCheck, title: "Book Your Service", description: "Discuss your requirements, agree on pricing and schedule your services." },
  { icon: CircleCheckBig, title: "Get The Job Done", description: "Have your service completed and share your experience." },
]

// The faded category board on the photo: decoration only
const boardTiles = [
  { icon: Zap, name: "Electrician", count: 50 },
  { icon: Wrench, name: "Plumber", count: 25 },
  { icon: PaintRoller, name: "Painter", count: 10 },
  { icon: Grid2x2, name: "Floor Installer", count: 10 },
  { icon: Warehouse, name: "Roofer", count: 10 },
  { icon: Sparkles, name: "Cleaning", count: 25 },
  { icon: House, name: "Interior Design", count: 10 },
  { icon: Fan, name: "HVAC Installer", count: 25 },
]

const STEP_MS = 4000

export const HowItWorks = () => {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setTimeout(() => setActive((prev) => (prev + 1) % steps.length), STEP_MS)
    return () => window.clearTimeout(timer)
  }, [active, paused])

  return (
    <section id="how-it-works" className={cn("flex w-full flex-col items-center gap-12 bg-site-cream py-20 lg:gap-12 xl:py-26", sectionX)}>
      <SectionHeading
        align="center"
        eyebrow="How it works"
        title="Book an Artisan In Four Simple Steps"
        intro="Find the right professional, agree the work and pay safely, all without leaving your phone."
        className="max-w-292"
      />

      <div className="grid w-full items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:grid-cols-[34rem_1fr] xl:gap-0">
        {/* Photo with the faded category board and a "Find an Artisan" pill */}
        <div className="relative mx-auto w-full max-w-136 pb-24 sm:pb-20 xl:mx-0">
          <div className="relative aspect-542/665 overflow-hidden rounded-[25px]">
            <Image src={landingHowItWorks} alt="An artisan smiling at work" fill sizes="(min-width: 1280px) 542px, 90vw" className="object-cover object-[50%_25%]" />
          </div>
          <Link
            href="/categories"
            className="absolute top-[59%] right-4 z-10 rounded-full bg-secondary-orange px-4 py-1.75 text-base leading-7 font-semibold text-white shadow-lg transition-colors hover:bg-secondary-orange/90 sm:-right-6 xl:-right-10 min-[1700px]:-right-26"
          >
            Find an Artisan
          </Link>
          <Image src={landingCurvedArrow} alt="" aria-hidden unoptimized className="absolute top-[62%] right-0 z-10 hidden w-20 -scale-y-100 rotate-[36.58deg] sm:block xl:-right-30 min-[1700px]:-right-48" />
          <div
            aria-hidden
            className="absolute bottom-0 left-1/2 w-[min(29rem,92%)] -translate-x-1/2 overflow-hidden rounded-[29px] bg-white p-5 shadow-[0_0_4px_rgba(0,0,0,0.2)] sm:left-auto sm:-right-4 sm:translate-x-0 xl:-right-20 min-[1700px]:-right-58"
          >
            <div className="grid grid-cols-4 gap-3 opacity-40 sm:gap-5">
              {boardTiles.map(({ icon: Icon, name, count }) => (
                <div key={name} className="flex flex-col items-center gap-2.5 rounded-[7px] border border-[#D2D3D8] px-1 py-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#E6EAFA]/40 text-secondary-blue">
                    <Icon className="size-4" />
                  </span>
                  <span className="w-full truncate text-center font-sans text-[11px] text-black sm:text-xs">{name}</span>
                  <span className="hidden font-sans text-[7px] font-light text-black sm:block">{count} services available</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Steps, with a progress rail that follows the active one */}
        <ol
          className="flex flex-col gap-6 xl:pl-[16%] min-[1700px]:pl-[30%]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {steps.map(({ icon, title, description }, index) => {
            const isActive = index === active
            return (
              <li key={title} className="flex gap-6 sm:gap-15">
                <span aria-hidden className="relative h-43.75 w-1.5 shrink-0 overflow-hidden rounded-xl bg-[#F0EEEE]">
                  <span className={cn("absolute inset-x-0 top-0 rounded-xl bg-secondary-orange transition-[height] ease-out", isActive ? "h-29 duration-[4000ms]" : "h-0 duration-300")} />
                </span>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-current={isActive ? "step" : undefined}
                  className="flex cursor-pointer flex-col items-start gap-4 pt-4 text-left outline-none focus-visible:ring-3 focus-visible:ring-secondary-orange/40"
                >
                  <IconTile icon={icon} active={isActive} />
                  <span className="text-xl font-bold text-site-ink sm:text-2xl">{title}</span>
                  <span className="text-base leading-6.5 text-site-muted">{description}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
