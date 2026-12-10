import Image from "next/image"
import Link from "next/link"
import {
  BadgeCheck,
  CalendarCheck,
  ClipboardPen,
  Gem,
  Handshake,
  HeartHandshake,
  Lightbulb,
  MapPin,
  MessagesSquare,
  Search,
  ShieldCheck,
  Star,
  TrendingUp,
  UsersRound,
  Wallet,
  CircleCheck,
  Hammer,
  type LucideIcon,
} from "lucide-react"
import { aboutHero, dressmaker, painter, servicesWeOffer, vision } from "@/assets/site"
import { JoinButton } from "@/components/site/join-button"
import { PageHero } from "@/components/site/page-hero"
import { PostRequestCta } from "@/components/site/post-request-button"
import { Button } from "@/components/ui/button"

interface Point {
  icon: LucideIcon
  title: string
  description: string
}

const requestSteps: Point[] = [
  { icon: ClipboardPen, title: "Post your request", description: "Describe the product or service you need." },
  { icon: Wallet, title: "Set your budget", description: "Say how much you're willing to spend." },
  { icon: UsersRound, title: "Get offers from experts", description: "Skilled professionals interested in your job send their prices." },
  { icon: CircleCheck, title: "Bring your idea to life", description: "Choose the expert you prefer and agree on the job." },
]

const coreValues: Point[] = [
  { icon: ShieldCheck, title: "Trust", description: "Honesty, transparency and accountability in every job." },
  { icon: Gem, title: "Excellence", description: "A commitment to quality workmanship." },
  { icon: TrendingUp, title: "Empowerment", description: "Creating opportunities for skilled professionals." },
  { icon: HeartHandshake, title: "Inclusivity", description: "Equal opportunities regardless of gender or background." },
  { icon: Lightbulb, title: "Innovation", description: "Using technology to make everyday services simpler." },
  { icon: Handshake, title: "Community", description: "Supporting local businesses and economic growth." },
]

const reasons: Point[] = [
  { icon: BadgeCheck, title: "Verified professionals", description: "Hire artisans who have completed our verification process." },
  { icon: MapPin, title: "Local expertise", description: "Discover skilled artisans in your own community." },
  { icon: CalendarCheck, title: "Easy booking", description: "Find, compare and book professionals in a few steps." },
  { icon: Star, title: "Customer reviews", description: "Decide with confidence, based on real customer experiences." },
  { icon: MessagesSquare, title: "Customer support", description: "Our team is here to help whenever you need it." },
  { icon: Hammer, title: "Empowering artisans", description: "Helping skilled people find work and grow their businesses." },
]

const sectionHeading = "font-semibold text-2xl 425xl:text-3xl sm:text-4xl text-secondary-orange"
const sectionIntro = "text-primary-text/80 text-sm leading-6 425xl:text-base 425xl:leading-7"
const eyebrow = "text-xs font-semibold tracking-[0.18em] uppercase text-secondary-orange"

/** An icon tile with a title and line of text; `dark` for use on the navy panels */
const PointItem = ({ point, dark }: { point: Point, dark?: boolean }) => (
  <li className="flex items-start gap-4">
    <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${dark ? "bg-white/8 text-secondary-orange" : "bg-secondary-blue text-primary-white"}`}>
      <point.icon className="size-5" />
    </span>
    <div className="flex flex-col gap-1">
      <span className={`font-semibold ${dark ? "text-primary-white" : "text-primary-text"}`}>{point.title}</span>
      <span className={`text-sm leading-6 ${dark ? "text-primary-white/70" : "text-primary-text/75"}`}>{point.description}</span>
    </div>
  </li>
)

const FindExpertButton = ({ className = "" }: { className?: string }) => (
  <Button size="lg" variant="outline" className={`h-12 rounded-lg px-6 text-base ${className}`} render={<Link href="/categories" />} nativeButton={false}>
    <Search data-icon="inline-start" />
    Find an expert
  </Button>
)

const AboutUsIndex = () => (
  <>
    <PageHero image={aboutHero} imageAlt="Professional tradesperson at work">
      <div className="relative flex flex-col items-center w-full max-w-[80%] py-10 425xl:py-20 md:py-30 lg:pt-40 lg:pb-21 gap-6 text-center">
        <span className={eyebrow}>About Handwork Expert</span>
        <h1 className="text-4xl 425xl:text-5xl sm:text-6xl lg:text-[4rem] font-bold leading-tight text-primary-white">
          Trusted Hands. <span className="text-secondary-orange">Expert Work.</span>
        </h1>
        <p className="w-full lg:max-w-[60%] text-lg lg:text-xl text-primary-white/85">
          Connecting customers with skilled professionals across Nigeria. Find an expert, request a custom-made product or service, or post your needs and budget to bring your ideas to life.
        </p>
      </div>
    </PageHero>

    <section className="w-full flex flex-col items-center relative px-4 p-16 sm:px-16 xl:px-28">
      <div className="flex flex-col w-full lg:max-w-[90%] items-center gap-24 sm:gap-28 my-16">
        {/* Who we are */}
        <div className="grid w-full items-center gap-10 md:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <span className={eyebrow}>Who we are</span>
            <h2 className={sectionHeading}>Connecting talent. Building trust. Creating opportunities.</h2>
            <p className={sectionIntro}>
              Handwork Expert is a digital marketplace that connects individuals, households and businesses with skilled artisans, craftsmen and service professionals. We believe finding the right professional should be simple, convenient and reliable, whether you need plumbing, electrical repairs or carpentry, or fashion, beauty, cleaning and car repairs.
            </p>
            <p className={sectionIntro}>
              Beyond finding professionals, you can request custom-made products and personalised services. Have a design, a creative idea or a unique project in mind? We connect you with people who can make it real. And we help artisans show their skills, reach more customers, build their reputation and grow lasting businesses.
            </p>
          </div>
          <Image src={servicesWeOffer} alt="Carpenter at work" className="mx-auto h-auto w-full max-w-120" />
        </div>

        {/* Three ways to use it */}
        <div className="flex w-full flex-col items-center gap-10">
          <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
            <span className={eyebrow}>How you can use Handwork Expert</span>
            <h2 className={sectionHeading}>One platform, three ways in</h2>
          </div>
          <div className="grid w-full gap-5 md:grid-cols-3">
            <div className="flex flex-col gap-4 rounded-2xl border border-black/8 p-6 shadow-[0px_4px_25px_#0000000D]">
              <Search className="size-7 text-secondary-orange" />
              <h3 className="text-xl font-semibold text-primary-text">Find an expert</h3>
              <p className="flex-1 text-sm leading-6 text-primary-text/75">Browse verified artisans, compare their work and reviews, and book the one you want.</p>
              <FindExpertButton className="self-start" />
            </div>
            <div className="flex flex-col gap-4 rounded-2xl bg-secondary-blue p-6 text-primary-white">
              <ClipboardPen className="size-7 text-secondary-orange" />
              <h3 className="text-xl font-semibold">Post a request</h3>
              <p className="flex-1 text-sm leading-6 text-primary-white/75">Describe what you need, set your budget, and let artisans come to you with offers.</p>
              <PostRequestCta className="self-start" />
            </div>
            <div className="flex flex-col gap-4 rounded-2xl border border-black/8 p-6 shadow-[0px_4px_25px_#0000000D]">
              <Hammer className="size-7 text-secondary-orange" />
              <h3 className="text-xl font-semibold text-primary-text">Become an expert</h3>
              <p className="flex-1 text-sm leading-6 text-primary-text/75">Show your skills, get job requests from customers near you, and earn on your own terms.</p>
              <JoinButton role="ARTISAN" label="Join as an artisan" signedInLabel="Go to your dashboard" className="self-start" />
            </div>
          </div>
        </div>

        {/* Custom requests */}
        <div className="grid w-full items-center gap-10 md:grid-cols-2 lg:gap-20">
          <div className="relative hidden md:block">
            <Image src={painter} alt="Painter at work" className="h-auto w-full max-w-120 rounded-[20px] object-cover" />
            <span className="absolute left-1/2 -bottom-7 -translate-x-1/2 rounded-[10px] bg-primary-white px-4 py-5 text-xs font-semibold text-nowrap text-black shadow-[0px_4px_25px_#0000000D]">
              “every task finds its expert touch”
            </span>
          </div>
          <div className="flex flex-col gap-6 rounded-2xl bg-secondary-blue p-6 sm:p-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-semibold text-primary-white sm:text-3xl">Your Request. Your Budget. Expert Solutions.</h2>
              <p className="text-sm leading-6 text-primary-white/75 sm:text-base sm:leading-7">
                Post the product or service you need, describe your requirements, and set your preferred budget. Connect with skilled professionals who can bring your ideas to life.
              </p>
            </div>
            <ul className="flex flex-col gap-5 border-t border-white/10 pt-6">
              {requestSteps.map((step) => (
                <PointItem key={step.title} point={step} dark />
              ))}
            </ul>
            <PostRequestCta className="w-full" />
          </div>
        </div>

        {/* Mission, vision, purpose */}
        <div className="grid w-full items-center gap-10 md:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className={sectionHeading}>Our Mission</h2>
              <p className={sectionIntro}>
                To make reliable skilled professionals, custom-made products and personalised services easy to reach, while giving artisans the digital tools, visibility and opportunities they need to grow their businesses and improve their livelihoods.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className={sectionHeading}>Our Vision</h2>
              <p className={sectionIntro}>
                To become Africa&rsquo;s most trusted marketplace for skilled services, craftsmanship and custom-made products, changing how people discover talent and bring their ideas to life, while creating economic opportunities for millions of skilled people.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className={sectionHeading}>Our Purpose</h2>
              <p className={sectionIntro}>
                To bridge the gap between skilled talent, customer needs and economic opportunity, promoting creativity, entrepreneurship, dignity and financial independence through skilled work.
              </p>
            </div>
          </div>
          <Image src={vision} alt="Artisans at work" className="mx-auto h-auto w-full max-w-120" />
        </div>

        {/* Belief */}
        <blockquote className="w-full rounded-2xl bg-[#FFF2EB] px-6 py-10 text-center sm:px-12">
          <p className="mx-auto max-w-3xl text-lg font-medium leading-8 text-primary-text sm:text-2xl sm:leading-10">
            Every skill has value. Every idea deserves to become reality. Every customer deserves quality service, and every hardworking professional deserves a chance to succeed.
          </p>
        </blockquote>

        {/* Core values */}
        <div className="flex w-full flex-col items-center gap-10">
          <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
            <span className={eyebrow}>What we stand for</span>
            <h2 className={sectionHeading}>Our Core Values</h2>
          </div>
          <ul className="grid w-full gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <PointItem key={value.title} point={value} />
            ))}
          </ul>
        </div>

        {/* Why choose us */}
        <div className="flex w-full flex-col items-center gap-10">
          <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
            <h2 className={sectionHeading}>Why Choose Handwork Expert?</h2>
            <p className={sectionIntro}>We make finding skilled artisans easy and reliable, so every job is done right the first time.</p>
          </div>
          <ul className="grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex flex-col items-center gap-3 rounded-2xl border border-black/8 px-5 py-8 text-center">
                <span className="mb-2 flex size-14 items-center justify-center rounded-full bg-secondary-blue text-primary-white">
                  <Icon className="size-6" />
                </span>
                <span className="font-semibold text-primary-text">{title}</span>
                <span className="text-sm leading-6 text-primary-text/75">{description}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Closing call to action, for both sides */}
        <div className="grid w-full overflow-hidden rounded-2xl bg-secondary-blue md:grid-cols-2">
          <Image src={dressmaker} alt="Two dressmakers sewing in their workshop" className="h-64 w-full object-cover md:h-full" />
          <div className="flex flex-col justify-center gap-5 p-6 sm:p-10">
            <h2 className="text-2xl font-semibold text-primary-white sm:text-4xl">Your Skills. Your Future. Your Opportunity.</h2>
            <p className="text-sm leading-6 text-primary-white/75 sm:text-base sm:leading-7">
              Whether you need a reliable professional or want to turn your skills into greater opportunities, Handwork Expert is here to connect you.
            </p>
            <div className="flex flex-col gap-3 425xl:flex-row">
              <FindExpertButton className="border-white/40 bg-white/10 text-primary-white hover:bg-white/20 hover:text-primary-white" />
              <JoinButton role="ARTISAN" label="Become an expert" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
)

export default AboutUsIndex
