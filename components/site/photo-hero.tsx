import type { ReactNode } from "react"
import type { StaticImageData } from "next/image"
import { PageHero } from "@/components/site/page-hero"

interface PhotoHeroProps {
  image: StaticImageData
  eyebrow: string
  title: ReactNode
  intro: string
  /** Buttons under the intro */
  children?: ReactNode
}

/** Navy-tinted photo hero with centred text, used by the contact and FAQ pages */
export const PhotoHero = ({ image, eyebrow, title, intro, children }: PhotoHeroProps) => (
  <PageHero image={image} imageClassName="scale-[1.01] object-top blur-[1.5px]" className="justify-center bg-secondary-blue">
    <div className="relative flex w-full max-w-284 flex-col items-center gap-7 py-20 text-center">
      <p className="text-sm font-semibold tracking-[0.12em] text-white uppercase sm:text-base">{eyebrow}</p>
      <h1 className="text-5xl leading-none font-bold tracking-[-0.03em] text-secondary-orange sm:text-7xl xl:text-8xl">{title}</h1>
      <p className="max-w-140 text-lg leading-[1.6] text-white/90 sm:text-xl">{intro}</p>
      {children}
    </div>
  </PageHero>
)
