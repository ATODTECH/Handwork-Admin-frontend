import type { CSSProperties } from "react"
import Image from "next/image"
import { cn } from "cn"
import { landingRequestPath, landingRequestPathEnd } from "@/assets/site"
import { ctaVariants, SectionHeading, sectionX } from "@/components/site/landing"
import { PostRequestCta } from "@/components/site/post-request-button"

// From xl up the cards sit on the dashed path as in the design: positions are % of a 1489 × 960 board, applied only at xl
const steps = [
  { title: "Post Your Request", description: "Describe the product or service you need. Add photos or designs if necessary.", card: { left: "6.31%", top: "6.98%" }, badge: { left: "0%", top: "0%" } },
  { title: "Describe Your Budget", description: "Specify how much you are willing to spend and your preferred timeline.", card: { left: "58.76%", top: "8.85%" }, badge: { left: "54.73%", top: "0.63%" } },
  { title: "Connect With Interested Expert", description: "Review interested professionals and discuss your requirements.", card: { left: "6.31%", top: "39.27%" }, badge: { left: "0%", top: "31.04%" } },
  { title: "Choose an Expert", description: "Agree on the price, scope of work and delivery timeline.", card: { left: "60.11%", top: "39.27%" }, badge: { left: "54.73%", top: "31.04%" } },
  { title: "Get It Done", description: "Have your product created or service completed and share your experience.", card: { left: "32.64%", top: "81.04%" }, badge: { left: "27.27%", top: "72.81%" } },
]

export const SpecialRequestSection = () => (
  <section className={cn("flex w-full flex-col gap-14 bg-white py-20 xl:gap-20 xl:py-26", sectionX)}>
    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
      <SectionHeading
        eyebrow="Special request"
        title="You Imagine It. We Connect You. Experts Make It Happen."
        intro="From custom furniture and fashion designs to everyday repairs and specialized services, simply tell us what you need and how much you're willing to pay."
        className="max-w-252"
      />
      <PostRequestCta label="Post a Request" className={cn(ctaVariants({ tone: "orange" }), "w-fit shrink-0")} />
    </div>

    <ol className="relative grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:block xl:aspect-1489/960 xl:w-full xl:max-w-372 xl:self-center">
      <Image src={landingRequestPath} alt="" aria-hidden unoptimized className="absolute top-[6.99%] left-[4.5%] hidden h-[52.52%] w-[85.1%] max-w-none xl:block" />
      <Image src={landingRequestPathEnd} alt="" aria-hidden unoptimized className="absolute top-[65.73%] left-[31.16%] hidden h-[17.76%] w-[37.51%] max-w-none xl:block" />
      {steps.map(({ title, description, card, badge }, index) => (
        <li key={title} className="relative pt-12 pl-10 sm:last:col-span-2 sm:last:w-[calc(50%-1.25rem)] sm:last:justify-self-center xl:static xl:p-0">
          <span
            aria-hidden
            style={{ "--x": badge.left, "--y": badge.top } as CSSProperties}
            className="absolute top-0 left-0 xl:top-(--y) xl:left-(--x) h-30.5 w-33.75 rounded-[28px] bg-site-lavender px-4 pt-5 text-4xl leading-6.75 font-medium text-secondary-orange xl:h-[12.71%] xl:w-[9.07%]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div style={{ "--x": card.left, "--y": card.top } as CSSProperties} className="relative flex min-h-45.5 flex-col justify-center gap-2 rounded-[28px] bg-site-cream px-10 py-8 xl:absolute xl:top-(--y) xl:left-(--x) xl:h-[18.96%] xl:min-h-0 xl:w-[39.89%]">
            <h3 className="text-2xl font-bold text-site-ink xl:text-[28px] xl:leading-7.25">{title}</h3>
            <p className="text-base leading-6.5 text-site-muted">{description}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
)
