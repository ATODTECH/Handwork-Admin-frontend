import type { ComponentProps, ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight, CalendarDays, House, MapPin, MessageSquare, PencilLine, Search, ShieldCheck, Star, TrendingUp, UserRound, UsersRound, Zap,
  type LucideIcon,
} from "lucide-react"
import { cn } from "cn"
import {
  aboutFashionDesigner, aboutHairStylist, aboutHeroPhoto, aboutLounge, aboutMechanic, aboutPainter, aboutTailor, aboutTechnician,
} from "@/assets/site"
import { ctaVariants, IconTile, SectionHeading, sectionX } from "@/components/site/landing"
import { JoinButton } from "@/components/site/join-button"
import { PostRequestCta } from "@/components/site/post-request-button"
import { Button } from "@/components/ui/button"

interface Point {
  icon: LucideIcon
  title: string
  description: string
}

const coreValues: Point[] = [
  { icon: ShieldCheck, title: "Trust", description: "We verify, so you can book with confidence." },
  { icon: Star, title: "Excellence", description: "Quality work is the standard, not the exception." },
  { icon: TrendingUp, title: "Empowerment", description: "We help artisans earn, grow and be seen." },
  { icon: UsersRound, title: "Inclusivity", description: "Every skill and every person has a place here." },
  { icon: Zap, title: "Innovation", description: "Simple technology that makes hiring skilled help easier." },
  { icon: House, title: "Community", description: "We grow stronger when local talent and neighbours connect." },
]

const reasons: Point[] = [
  { icon: ShieldCheck, title: "Verified Professionals", description: "Find professionals who have completed our verification process." },
  { icon: MapPin, title: "Local Expertise", description: "Discover skilled artisans within your community." },
  { icon: CalendarDays, title: "Easy Booking", description: "Find, connect with and book professionals conveniently." },
  { icon: Star, title: "Customer Reviews", description: "Make informed decisions based on genuine customer experiences." },
  { icon: MessageSquare, title: "Customer Support", description: "Get assistance when you need it." },
  { icon: TrendingUp, title: "Empowering Artisans", description: "Helping skilled professionals find opportunities and grow their businesses." },
]

const EXPERT_TOUCH = "Every task finds its expert touch."

/** Orange "Find an Expert" link to the categories page */
const FindExpertButton = ({ leadingIcon, className }: { leadingIcon?: boolean, className?: string }) => (
  <Button className={cn(ctaVariants({ tone: "orange" }), "w-fit", className)} render={<Link href="/categories" />} nativeButton={false}>
    {leadingIcon && <Search data-icon="inline-start" />}
    Find an Expert
    {!leadingIcon && <ArrowRight data-icon="inline-end" />}
  </Button>
)

/** Rounded photo that fills its box */
const Photo = ({ src, alt, sizes, className, priority }: { src: ComponentProps<typeof Image>["src"], alt: string, sizes: string, className?: string, priority?: boolean }) => (
  <div className={cn("relative overflow-hidden rounded-3xl", className)}>
    <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className="object-cover" />
  </div>
)

const Section = ({ className, children }: { className?: string, children: ReactNode }) => (
  <section className={cn("w-full py-16 sm:py-20 xl:py-26", sectionX, className)}>{children}</section>
)

const AboutUsIndex = () => (
  <>
    {/* Hero */}
    <Section className="bg-secondary-blue pt-32 sm:pt-36 xl:pt-46">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-16 xl:gap-24">
        <div className="flex flex-col items-start gap-7">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-secondary-orange sm:text-base">About us</p>
          <h1 className="text-5xl font-bold leading-[1.05] tracking-[-0.02em] text-white sm:text-6xl xl:text-[clamp(4rem,4.6vw,5.5rem)]">
            Trusted Hands. Expert Work.
          </h1>
          <p className="max-w-150 text-lg leading-[1.6] text-site-muted-dark sm:text-xl">
            Handwork Expert connects customers with skilled professionals across Nigeria. Find an expert, request custom work, or post a need with your budget.
          </p>
          <div className="flex flex-col gap-4 pt-2 425xl:flex-row">
            <FindExpertButton />
            <PostRequestCta label="Post a Request" className={cn(ctaVariants({ tone: "outline" }), "has-data-[icon=inline-end]:pr-7 [&_svg]:hidden")} />
          </div>
        </div>
        <Photo src={aboutHeroPhoto} alt="A smiling artisan holding a power tool" sizes="(min-width: 1024px) 720px, 100vw" className="aspect-6/5 w-full" priority />
      </div>
    </Section>

    {/* Who we are */}
    <Section className="bg-site-cream">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 xl:gap-24">
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <Photo src={aboutLounge} alt="A furnished waiting lounge" sizes="(min-width: 1024px) 341px, 50vw" className="h-full min-h-72 sm:min-h-140" />
          <div className="grid grid-rows-2 gap-3 sm:gap-5">
            <Photo src={aboutTailor} alt="A tailor sewing at her machine" sizes="(min-width: 1024px) 341px, 50vw" className="min-h-34 sm:min-h-67.5" />
            <Photo src={aboutHairStylist} alt="A hair stylist styling a client's hair" sizes="(min-width: 1024px) 341px, 50vw" className="min-h-34 sm:min-h-67.5" />
          </div>
        </div>
        <SectionHeading
          eyebrow="Who we are"
          title="Connecting talent. Building trust. Creating opportunities."
          intro="Handwork Expert is a digital marketplace that connects individuals, households and businesses with skilled artisans, craftsmen and service professionals. We believe finding the right professional should be simple, convenient and reliable, whether you need plumbing, electrical repairs or carpentry, or fashion, beauty, cleaning and car repairs."
          className="gap-5"
        />
      </div>
    </Section>

    {/* Custom requests */}
    <Section className="bg-white">
      <div className="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
        <p className="text-2xl leading-[1.3] font-bold tracking-[-0.01em] text-site-ink sm:text-3xl lg:order-3 xl:text-4xl">
          Beyond finding professionals, you can request custom-made products and personalised services.
        </p>
        <p className="text-base leading-[1.6] text-site-muted sm:text-lg lg:order-2">
          Have a design, a creative idea or a unique project in mind? We connect you with people who can make it real. And we help artisans show their skills, reach more customers, build their reputation and grow lasting businesses.
        </p>
        <FindExpertButton className="lg:order-1" />
      </div>
    </Section>

    {/* Three ways in */}
    <Section className="bg-site-sand">
      <div className="flex flex-col gap-12">
        <SectionHeading eyebrow="How you can use Handwork Expert" title="One platform, three ways in" />
        <ol className="grid gap-6 md:grid-cols-3">
          <WayCard number="01" icon={Search} title="Find an Expert" description="Browse categories and compare verified artisans by their reviews and ratings.">
            <FindExpertButton />
          </WayCard>
          <WayCard number="02" icon={PencilLine} title="Post a Request" description="Describe the job, set your budget and let experts come to you with offers.">
            <PostRequestCta label="Post a Request" className={cn(ctaVariants({ tone: "orange" }), "w-fit")} />
          </WayCard>
          <WayCard number="03" icon={UserRound} title="Become an Expert" description="Create your artisan profile, receive job requests and grow your business.">
            <JoinButton role="ARTISAN" label="Join as an Artisan" signedInLabel="Go to your dashboard" className={cn(ctaVariants({ tone: "navy" }), "w-fit")} />
          </WayCard>
        </ol>
        <p className="text-2xl font-medium text-secondary-orange sm:text-3xl xl:text-4xl">{EXPERT_TOUCH}</p>
      </div>
    </Section>

    {/* Mission */}
    <Section className="bg-secondary-blue">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,40rem)_1fr] lg:gap-16 xl:gap-24">
        <Photo src={aboutMechanic} alt="A mechanic smiling while repairing a car engine" sizes="(min-width: 1024px) 640px, 100vw" className="aspect-640/594 w-full" />
        <SectionHeading
          eyebrow="What drives Handwork Expert"
          title="Our Mission"
          tone="dark"
          intro="To make reliable skilled professionals, custom-made products and personalised services easy to reach, while giving artisans the digital tools, visibility and opportunities they need to grow their businesses and improve their livelihoods."
          introClassName="text-white/85"
        />
      </div>
    </Section>

    {/* Vision */}
    <Section className="bg-white pb-24 sm:pb-28 xl:pb-34">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 xl:gap-24">
        <div className="flex flex-col gap-6 sm:gap-8">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-secondary-orange sm:text-5xl xl:text-6xl">Our Vision</h2>
          <p className="text-base leading-[1.75] text-site-ink sm:text-lg">
            To become Africa&rsquo;s most trusted marketplace for skilled services, craftsmanship and custom-made products, changing how people discover talent and bring their ideas to life, while creating economic opportunities for millions of skilled people.
          </p>
        </div>
        <div className="relative">
          <Photo src={aboutPainter} alt="A painter in a hard hat holding a paint roller" sizes="(min-width: 1024px) 944px, 100vw" className="aspect-944/549 w-full" />
          <p className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-2xl bg-secondary-blue px-6 py-4 text-sm font-medium whitespace-nowrap text-white sm:px-12 sm:py-6 sm:text-xl">
            &ldquo;every task finds its expert touch&rdquo;
          </p>
        </div>
      </div>
    </Section>

    {/* Purpose: an orange panel with the photo set into its bottom-right corner */}
    <Section className="bg-white pt-0 sm:pt-0 xl:pt-0">
      <div className="relative overflow-hidden rounded-[32px] bg-secondary-orange lg:grid lg:min-h-133 lg:grid-cols-[minmax(0,1fr)_34%] lg:rounded-[40px]">
        <div className="flex flex-col gap-10 p-6 sm:p-10 lg:order-1 lg:justify-center lg:gap-14 lg:py-16 lg:pr-0 lg:pl-24">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl lg:hidden">Our Purpose</h2>
          <blockquote className="border-l-2 border-white pl-6 text-base leading-[2] text-white sm:pl-12 sm:text-lg">
            To bridge the gap between skilled talent, customer needs and economic opportunity, promoting creativity, entrepreneurship, dignity and financial independence through skilled work.
          </blockquote>
          <blockquote className="border-l-2 border-site-ink/20 pl-6 text-base leading-[2] text-site-ink sm:pl-12 sm:text-lg">
            Every skill has value. Every idea deserves to become reality. Every customer deserves quality service, and every hardworking professional deserves a chance to succeed.
          </blockquote>
        </div>
        <h2 className="hidden px-10 pt-24 text-4xl font-bold tracking-[-0.02em] whitespace-nowrap text-white lg:order-2 lg:block xl:text-5xl 2xl:text-6xl">Our Purpose</h2>
        <div className="bg-white pt-3 lg:absolute lg:right-0 lg:bottom-0 lg:h-[51%] lg:w-[calc(34%+0.75rem)] lg:rounded-tl-[36px] lg:pl-3">
          <Photo src={aboutTechnician} alt="A technician working on network cables" sizes="(min-width: 1024px) 560px, 100vw" className="aspect-549/269 w-full rounded-none lg:aspect-auto lg:h-full lg:rounded-3xl" />
        </div>
      </div>
    </Section>

    {/* Core values */}
    <Section className="bg-white pt-0 sm:pt-0 xl:pt-0">
      <div className="flex flex-col gap-12">
        <SectionHeading align="center" eyebrow="Our core values" title="What we believe in" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map(({ icon, title, description }) => (
            <li key={title} className="flex gap-6 rounded-3xl border border-black/8 p-6 sm:p-9">
              <IconTile icon={icon} className="size-16 bg-[#EEF0FB] text-secondary-blue [&_svg]:size-8" />
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-site-ink sm:text-2xl">{title}</h3>
                <p className="text-base leading-[1.6] text-site-muted sm:text-[17px]">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>

    {/* Why choose us */}
    <Section className="bg-site-cream">
      <div className="flex flex-col gap-12">
        <SectionHeading eyebrow="Why us" title="Why Choose Handwork Expert?" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon, title, description }) => (
            <li key={title} className="flex flex-col items-center gap-4 rounded-3xl bg-white px-6 py-9 text-center">
              <IconTile icon={icon} className="size-13 [&_svg]:size-6.5" />
              <h3 className="text-xl font-bold text-site-ink sm:text-2xl">{title}</h3>
              <p className="max-w-110 text-base leading-[1.6] text-site-muted sm:text-[17px]">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>

    {/* Closing call to action */}
    <Section className="bg-white">
      <div className="grid overflow-hidden rounded-[32px] bg-secondary-blue lg:grid-cols-2 lg:rounded-[40px]">
        <div className="relative aspect-848/622 w-full">
          <Image src={aboutFashionDesigner} alt="A smiling fashion designer at her worktable" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center gap-6 p-6 sm:p-12 xl:px-18">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl xl:text-6xl">
            Your Skills. Your Future. Your Opportunity.
          </h2>
          <p className="text-base leading-[1.6] text-white/85 sm:text-lg">
            Whether you need a reliable professional or want to turn your skills into greater opportunities, Handwork Expert is here to connect you.
          </p>
          <div className="flex flex-col gap-4 pt-2 425xl:flex-row">
            <FindExpertButton leadingIcon />
            <JoinButton role="ARTISAN" label="Become an Expert" className={cn(ctaVariants({ tone: "glass" }), "w-fit")} />
          </div>
        </div>
      </div>
    </Section>
  </>
)

/** One of the "three ways in" cards: icon, step number, text and its button */
const WayCard = ({ number, icon, title, description, children }: Point & { number: string, children: ReactNode }) => (
  <li className="flex flex-col gap-5 rounded-3xl bg-white p-6 sm:p-10">
    <div className="flex items-center justify-between">
      <IconTile icon={icon} className="size-16 [&_svg]:size-8" />
      <span className="text-lg font-semibold text-secondary-orange">{number}</span>
    </div>
    <h3 className="text-2xl font-bold text-site-ink sm:text-[28px]">{title}</h3>
    <p className="flex-1 text-base leading-[1.6] text-site-muted sm:text-lg">{description}</p>
    <div className="pt-4">{children}</div>
  </li>
)

export default AboutUsIndex
