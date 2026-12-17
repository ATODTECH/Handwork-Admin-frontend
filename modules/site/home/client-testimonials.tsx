"use client"

import { useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "cn"
import { clientTestimonial1, clientTestimonial2, landingQuoteMark } from "@/assets/site"
import { sectionX } from "@/components/site/landing"

const testimonials = [
  {
    name: "Emmanuel Samuel",
    image: clientTestimonial1,
    quote: "I had a major plumbing emergency, and Handwork Expert saved the day, quick response, professional service, and fair pricing.",
  },
  {
    name: "Sarah Johnson",
    image: clientTestimonial2,
    quote: "The electrician was knowledgeable and fixed my wiring issue in no time. I'll definitely use Handwork Expert again!",
  },
]

const navButton = "flex h-8.75 w-8.5 cursor-pointer items-center justify-center rounded-[5px] border border-secondary-blue outline-none focus-visible:ring-3 focus-visible:ring-secondary-blue/40 [&_svg]:size-6"
const quoteMark = "size-12 shrink-0 sm:size-16 min-[90rem]:size-21.25"
const nameText = "absolute bottom-[8.5%] left-[56%] text-xl font-semibold whitespace-nowrap sm:text-3xl xl:text-[40px] xl:leading-12"

/** Photo with its navy and white panels (part of the image) and the name written across its right edge */
const ClientPhoto = ({ name, image }: Pick<(typeof testimonials)[number], "name" | "image">) => (
  <div className="relative w-60 shrink-0 sm:w-80 xl:w-101.25">
    <Image src={image} alt="" sizes="(min-width: 1280px) 405px, (min-width: 640px) 320px, 240px" draggable={false} className="h-auto w-full" />
    {/* the image's own outline is navy; this covers it in orange */}
    <span aria-hidden className="absolute top-[13.1%] left-[59.7%] h-[32.5%] w-[40.3%] rounded-[15.3%/17.7%] border border-secondary-orange" />
    <p className={cn(nameText, "text-primary-text")}>{name}</p>
    {/* white copy of the name, cut off where the photo ends (86.1% of the width) */}
    <div aria-hidden className="absolute inset-0 [clip-path:inset(0_13.9%_0_0)]">
      <p className={cn(nameText, "text-white [text-shadow:0_1px_6px_rgb(0_0_0/0.6)]")}>{name}</p>
    </div>
  </div>
)

export const ClientTestimonialsSection = () => {
  const [current, setCurrent] = useState(0)
  const item = testimonials[current]
  const go = (step: number) => setCurrent((prev) => (prev + step + testimonials.length) % testimonials.length)

  return (
    <section aria-roledescription="carousel" aria-label="What clients say" className={cn("w-full bg-site-sand py-16", sectionX)}>
      <div className="mx-auto flex w-full max-w-346 flex-col gap-10 xl:gap-12">
        <h2 className="text-center text-3xl font-semibold text-secondary-orange sm:text-4xl xl:text-[55px] xl:leading-tight">What Clients Say</h2>

        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              aria-live="polite"
              className="flex flex-col gap-10 lg:flex-row lg:gap-12 xl:gap-19"
            >
              <ClientPhoto name={item.name} image={item.image} />
              <div className="flex max-w-189 min-w-0 flex-1 items-start self-start">
                <Image src={landingQuoteMark} alt="" className={quoteMark} />
                <blockquote className="min-w-0 flex-1 pt-6 text-xl leading-[1.25] text-primary-text sm:pt-8 sm:text-2xl min-[90rem]:pt-11.5 min-[90rem]:text-[35px]">
                  {item.quote}
                </blockquote>
                <Image src={landingQuoteMark} alt="" className={cn(quoteMark, "translate-y-1/4 -scale-x-100 self-end")} />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex justify-end gap-3.25 lg:absolute lg:right-0 lg:bottom-[8.5%] lg:mt-0">
            <button type="button" aria-label="Previous testimonial" onClick={() => go(-1)} className={cn(navButton, "bg-secondary-blue text-white hover:bg-secondary-blue/90")}>
              <ArrowLeft />
            </button>
            <button type="button" aria-label="Next testimonial" onClick={() => go(1)} className={cn(navButton, "text-secondary-blue hover:bg-secondary-blue hover:text-white")}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
