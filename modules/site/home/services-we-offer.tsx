import Image from "next/image"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { ArrowRight, ArrowUpRight, Droplet, PaintRoller, Ruler, Zap } from "lucide-react"
import { cn } from "cn"
import { landingPlumbingTile } from "@/assets/site"
import { SectionHeading, sectionX } from "@/components/site/landing"
import { categoryHref } from "@/modules/site/categories-details/data"

interface Trade {
  icon: LucideIcon
  title: string
  description: string
  href: string
}

const trades: Trade[] = [
  { icon: Zap, title: "Electrical", description: "Wiring, fittings, fault finding and installations.", href: categoryHref("electrical") },
  { icon: PaintRoller, title: "Painting", description: "Interior and exterior finishes, done neatly.", href: categoryHref("property", { query: "Painting" }) },
  { icon: Ruler, title: "Carpentry", description: "Doors, wardrobes, furniture and repairs.", href: categoryHref("furniture") },
]

const tileClass = "group flex h-44 flex-col sm:h-60 justify-between rounded-[20px] p-6 outline-none transition-colors focus-visible:ring-3 focus-visible:ring-secondary-orange/60"

const TradeTile = ({ icon: Icon, title, description, href }: Trade) => (
  <Link href={href} className={cn(tileClass, "border border-white/12 bg-site-panel/70 hover:border-white/30 hover:bg-site-panel")}>
    <span className="flex items-center justify-between">
      <Icon className="size-8 text-secondary-orange" />
      <ArrowUpRight className="size-5.5 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
    </span>
    <TileText title={title} description={description} />
  </Link>
)

const TileText = ({ title, description }: { title: string, description: string }) => (
  <span className="flex flex-col gap-1.5">
    <span className="text-[22px] leading-6.5 font-bold text-white">{title}</span>
    <span className="text-[15px] leading-[1.5] text-site-muted-dark">{description}</span>
  </span>
)

export const ServicesWeOffer = () => (
  <section aria-labelledby="what-we-offer" className={cn("w-full bg-secondary-blue py-20 xl:py-26", sectionX)}>
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-12">
        <SectionHeading eyebrow="What we offer" title={<span id="what-we-offer">Skilled Help For Every Job</span>} tone="dark" className="flex-1" />
        <p className="text-base leading-[1.6] text-site-muted-dark sm:text-[17px] lg:w-120">
          Plumbing, electrical work, painting, carpentry and more, all from verified artisans.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="grid gap-5 sm:grid-cols-2">
          {trades.map((trade) => <TradeTile key={trade.title} {...trade} />)}
          <Link href="/categories" className={cn(tileClass, "border border-dashed border-white/35 hover:border-white/60 hover:bg-white/5")}>
            <ArrowRight className="size-8 text-white transition-transform group-hover:translate-x-1" />
            <TileText title="More services" description="Browse every category on the platform." />
          </Link>
        </div>

        {/* Featured trade */}
        <Link
          href={categoryHref("property", { query: "Plumbing" })}
          className="group relative isolate flex min-h-100 flex-col justify-between overflow-hidden rounded-3xl bg-[#C2410C] p-6 sm:p-9 outline-none focus-visible:ring-3 focus-visible:ring-secondary-orange/60"
        >
          <Image src={landingPlumbingTile} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover object-[50%_35%] transition-transform duration-700 group-hover:scale-[1.03]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
          <span className="flex size-16 items-center justify-center rounded-full bg-white/18 backdrop-blur-sm">
            <Droplet className="size-8 text-white" />
          </span>
          <span className="flex flex-col gap-3">
            <span className="text-4xl font-bold tracking-[-0.02em] text-white sm:text-[52px] sm:leading-13.75">Plumbing</span>
            <span className="max-w-95 text-lg leading-7 text-white">Leak repairs, pipe installations, tank replacement and more.</span>
            <span className="flex items-center gap-2 pt-2 text-base font-semibold text-secondary-orange">
              Find a Plumber
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </span>
          </span>
        </Link>
      </div>
    </div>
  </section>
)
