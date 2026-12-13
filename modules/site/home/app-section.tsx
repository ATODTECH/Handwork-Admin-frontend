import Image from "next/image"
import { Check, LockKeyhole } from "lucide-react"
import { cn } from "cn"
import { landingBackdropCircle } from "@/assets/site"
import { LogoWordmark } from "@/components/logo"
import { ctaVariants, SectionHeading, sectionX } from "@/components/site/landing"
import { JoinButton } from "@/components/site/join-button"

const benefits = [
  "Post a request in a few minutes",
  "Compare prices from artisans near you",
  "Pay safely and only release it when the job is done",
]

const chips = ["Plumbing", "Electrical", "Painting", "Carpentry"]

/** A drawn phone showing the request form: decoration only */
const PhoneMockup = () => (
  <div aria-hidden className="relative mx-auto aspect-square w-full max-w-160 max-sm:aspect-auto max-sm:h-150">
    <Image src={landingBackdropCircle} alt="" unoptimized className="absolute inset-[9.375%] size-[81.25%]" />
    <div className="absolute top-1/2 left-1/2 -translate-y-1/2 flex h-135 w-67.5 -translate-x-1/2 flex-col gap-3.5 overflow-hidden rounded-[40px] border-9 border-site-ink bg-white px-6 pt-7.5 pb-6 shadow-[0_30px_60px_-20px_rgba(23,32,42,0.4)]">
      <LogoWordmark className="h-6 self-start text-site-ink" />
      <p className="text-[21px] leading-6.25 font-bold tracking-[-0.01em] text-site-ink">What do you need done?</p>
      <div className="flex flex-wrap gap-1.5">
        {chips.map((chip, i) => (
          <span
            key={chip}
            className={cn(
              "rounded-full px-3 py-2 text-[12.5px]",
              i === 0 ? "bg-secondary-orange font-semibold text-white" : "border border-site-chip-line font-medium text-site-ink",
            )}
          >
            {chip}
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-[11.5px] font-semibold text-site-muted">Describe the job</span>
        <span className="h-19 rounded-xl border border-site-chip-line px-3 py-2.5 text-[13px] leading-4.75 text-[#6B7280]">Leaking pipe under the kitchen sink</span>
      </div>
      <span className="flex h-11.5 shrink-0 items-center justify-center rounded-xl bg-secondary-blue text-[14.5px] font-semibold text-white">Post a Request</span>
      <span className="flex-1" />
      <span className="flex items-center gap-2.5 rounded-xl bg-site-cream p-3 text-[12.5px] leading-4.5 font-medium text-site-ink">
        <LockKeyhole className="size-5.5 shrink-0 text-secondary-orange" />
        Payment is held safely until the job is done
      </span>
    </div>
  </div>
)

export const ProHandyAppSection = () => (
  <section className={cn("w-full bg-site-cream py-20 xl:py-26", sectionX)}>
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,40rem)] lg:gap-16">
      <div className="flex flex-col items-start gap-6">
        <SectionHeading
          eyebrow="Works in your browser"
          title="Book an Artisan From Any Phone"
          intro="Handwork Expert works right in your browser, so you can find, book and pay for help wherever you are."
          introClassName="max-w-140"
        />
        <ul className="flex flex-col gap-4 py-1">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3.5 text-base leading-[1.5] text-site-ink sm:text-[17px]">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary-orange">
                <Check className="size-4 text-white" strokeWidth={3} />
              </span>
              {benefit}
            </li>
          ))}
        </ul>
        <JoinButton role="USER" label="Get Started, It's Free" signedInLabel="Go to your dashboard" className={ctaVariants({ tone: "orange" })} />
      </div>
      <PhoneMockup />
    </div>
  </section>
)
