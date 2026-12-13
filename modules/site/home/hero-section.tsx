"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Search } from "lucide-react"
import { cn } from "cn"
import {
  landingHeroCarpenter, landingHeroFashion, landingHeroHair, landingHeroPainter, landingHeroPlumber, landingHeroSwoosh,
} from "@/assets/site"
import { ctaVariants, sectionX } from "@/components/site/landing"
import { PostRequestCta } from "@/components/site/post-request-button"
import { Button } from "@/components/ui/button"

const slides = [
  { title: "Plumber", image: landingHeroPlumber },
  { title: "Carpenter", image: landingHeroCarpenter },
  { title: "Fashion Designer", image: landingHeroFashion },
  { title: "Hair Stylist", image: landingHeroHair },
  { title: "Painter", image: landingHeroPainter },
]

const ROTATE_MS = 5000

export const HeroSection = () => {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const slide = slides[current]
  // The current photo leads the strip, the rest follow in order
  const strip = slides.map((_, i) => slides[(current + i) % slides.length])

  const go = useCallback((index: number) => setCurrent((index + slides.length) % slides.length), [])

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Restarts on every change, so a manual jump gets a full turn too
    const timer = window.setTimeout(() => go(current + 1), ROTATE_MS)
    return () => window.clearTimeout(timer)
  }, [current, paused, go])

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Professionals on Handwork Expert"
      className={cn("relative isolate flex min-h-svh w-full items-center overflow-hidden bg-secondary-blue pt-28 pb-16 lg:min-h-[max(100svh,52rem)]", sectionX)}
    >
      {/* Background photo, a soft-light scrim, then the blurred navy band the copy sits on */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <AnimatePresence mode="sync">
          <motion.div
            key={slide.title}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image src={slide.image} alt="" fill priority={current === 0} sizes="100vw" className="object-cover object-[60%_30%]" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/70 mix-blend-soft-light" />
        <div className="absolute top-[21.8%] left-[-34.7%] flex aspect-3125/1773 w-[162.8%] items-center justify-center">
          <div className="relative aspect-2944/1142 w-[94.2%] rotate-[12.96deg]">
            <Image src={landingHeroSwoosh} alt="" unoptimized className="absolute top-[-64.79%] left-[-25.14%] block h-[229.58%] w-[150.28%] max-w-none" />
          </div>
        </div>
        {/* Extra shade on small screens, where the copy runs over the busiest part of the photo */}
        <div className="absolute inset-0 bg-linear-to-t from-secondary-blue/90 via-secondary-blue/40 to-secondary-blue/30 lg:hidden" />
      </div>

      <div className="grid w-full items-center gap-12 xl:grid-cols-[44rem_minmax(0,1fr)]">
        {/* Copy */}
        <div className="flex max-w-176 flex-col gap-8">
          <div className="flex flex-col gap-5">
            <h1 className="font-semibold text-white">
              <span className="block max-w-139 text-[clamp(2.5rem,4.2vw,4.0625rem)] leading-[1.34]">Connecting You With Professional</span>
              <span className="relative block h-[1.25em] overflow-hidden text-[clamp(2.75rem,4.9vw,4.8125rem)] leading-[1.2] font-extrabold text-secondary-orange">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={slide.title}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 top-0 whitespace-nowrap"
                  >
                    {slide.title}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>
            <p className="text-lg leading-[1.4] text-white sm:text-xl xl:text-[2rem]">
              From home repairs to expert craftsmanship, find verified artisans ready to deliver quality services quickly, efficiently, and at your convenience.
            </p>
          </div>
          <div className="flex flex-col gap-4 425xl:flex-row">
            <Button className={ctaVariants({ tone: "orange" })} render={<Link href="/categories" />} nativeButton={false}>
              <Search data-icon="inline-start" />
              Find an Artisan
            </Button>
            <PostRequestCta label="Post a Request" className={ctaVariants({ tone: "glass" })} />
          </div>
        </div>

        {/* Photo strip: the current trade leads, the next ones run off the right edge */}
        <div
          className="hidden flex-col gap-12 xl:flex xl:-mr-28"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ul className="flex items-end gap-7">
            {strip.map((item, i) => (
              <motion.li key={item.title} layout transition={{ type: "spring", stiffness: 260, damping: 30 }} className="shrink-0">
                <button
                  type="button"
                  aria-label={`Show ${item.title}`}
                  aria-current={i === 0}
                  onClick={() => go(current + i)}
                  className={cn(
                    "relative block cursor-pointer overflow-hidden rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-secondary-orange/60",
                    i === 0 ? "h-93.25 w-86 border-4 border-white" : "h-72 w-63 opacity-90 transition-opacity hover:opacity-100",
                  )}
                >
                  <Image src={item.image} alt={`${item.title} at work`} fill sizes="344px" className="object-cover" />
                </button>
              </motion.li>
            ))}
          </ul>
          <div className="flex gap-1.25">
            {slides.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Show ${item.title}`}
                aria-current={index === current}
                onClick={() => go(index)}
                className={cn(
                  "size-3 cursor-pointer rounded-full transition-colors outline-none focus-visible:ring-3 focus-visible:ring-white/60",
                  index === current ? "bg-secondary-orange" : "bg-white/60 hover:bg-white",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
