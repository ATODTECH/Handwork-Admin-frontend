"use client"

import { useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "cn"
import { clientTestimonial2, landingClientPhoto } from "@/assets/site"
import { Pill, sectionX } from "@/components/site/landing"
import Initials from "@/components/shared/initials"

const testimonials = [
  {
    name: "Emmanuel Samuel",
    role: "Client, plumbing emergency",
    image: landingClientPhoto,
    quote: "I had a major plumbing emergency, and Handwork Expert saved the day, quick response, professional service, and fair pricing.",
    highlights: ["Quick Response", "Professional Service", "Fair Pricing"],
  },
  {
    name: "Sarah Johnson",
    role: "Client, electrical repair",
    image: clientTestimonial2,
    quote: "The electrician was knowledgeable and fixed my wiring issue in no time. I'll definitely use Handwork Expert again!",
    highlights: ["Knowledgeable", "Fast Fix", "Would Book Again"],
  },
]

const navButton = "flex h-8.75 w-8.5 cursor-pointer items-center justify-center rounded-[5px] outline-none focus-visible:ring-3 focus-visible:ring-white/70 [&_svg]:size-6"

export const ClientTestimonialsSection = () => {
  const [current, setCurrent] = useState(0)
  const item = testimonials[current]
  const go = (step: number) => setCurrent((prev) => (prev + step + testimonials.length) % testimonials.length)

  return (
    <section aria-roledescription="carousel" aria-label="What clients say" className={cn("w-full bg-site-sand py-20 xl:py-26", sectionX)}>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,32.5rem)] lg:gap-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            aria-live="polite"
            className="flex flex-col items-start gap-6"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-secondary-orange sm:text-base">What clients say</p>
            <span aria-hidden className="h-15 text-8xl leading-none font-bold text-secondary-orange">&ldquo;</span>
            <blockquote className="text-2xl leading-[1.25] font-medium tracking-[-0.01em] text-site-ink sm:text-4xl xl:text-[44px] xl:leading-13.5">
              {item.quote}
            </blockquote>
            <div className="flex items-center gap-3.5">
              <Initials name={item.name} className="size-12 border-0 bg-secondary-blue text-[15px] font-semibold text-white" />
              <div className="flex flex-col gap-0.5">
                <p className="text-[17px] font-semibold text-site-ink">{item.name}</p>
                <p className="text-sm text-site-muted">{item.role}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {item.highlights.map((highlight) => <Pill key={highlight}>{highlight}</Pill>)}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="relative mx-auto aspect-square w-full max-w-130 overflow-hidden rounded-3xl bg-[#E3D3BD]">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div key={item.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0">
              <Image src={item.image} alt={item.name} fill sizes="(min-width: 1024px) 520px, 90vw" className="object-cover object-[50%_25%]" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute bottom-6 left-6 flex gap-3.25">
            <button type="button" aria-label="Previous testimonial" onClick={() => go(-1)} className={cn(navButton, "bg-secondary-blue text-white hover:bg-secondary-blue/90")}>
              <ArrowLeft />
            </button>
            <button type="button" aria-label="Next testimonial" onClick={() => go(1)} className={cn(navButton, "border border-secondary-orange bg-white/85 text-secondary-orange hover:bg-secondary-orange hover:text-white")}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
