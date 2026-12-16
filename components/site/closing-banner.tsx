import Image from "next/image"
import { cn } from "cn"
import { aboutFashionDesigner } from "@/assets/site"
import { FindExpertButton } from "@/components/site/find-expert-button"
import { JoinButton } from "@/components/site/join-button"
import { ctaVariants } from "@/components/site/landing"

interface ClosingBannerProps {
  title: string
  description: string
  className?: string
}

/** Navy banner with a photo and the "Find an Expert" / "Become an Expert" buttons, closing out a page */
export const ClosingBanner = ({ title, description, className }: ClosingBannerProps) => (
  <div className={cn("grid w-full overflow-hidden rounded-[32px] bg-secondary-blue lg:min-h-120 lg:grid-cols-2 lg:rounded-[40px] min-[90rem]:min-h-155", className)}>
    <div className="relative aspect-848/622 w-full lg:aspect-auto">
      <Image src={aboutFashionDesigner} alt="A smiling fashion designer at her worktable" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    </div>
    <div className="flex flex-col justify-center gap-6 p-6 sm:p-12 xl:px-18">
      <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl xl:text-6xl">{title}</h2>
      <p className="text-base leading-[1.6] text-white/85 sm:text-lg">{description}</p>
      <div className="flex flex-col gap-4 pt-2 425xl:flex-row 425xl:flex-wrap">
        <FindExpertButton leadingIcon className="has-data-[icon=inline-start]:pl-7" />
        <JoinButton role="ARTISAN" label="Become an Expert" className={cn(ctaVariants({ tone: "glass" }), "w-fit has-data-[icon=inline-end]:pr-7")} />
      </div>
    </div>
  </div>
)

/** The "join the network" wording of the banner, shared by the contact and FAQ pages */
export const JoinNetworkBanner = () => (
  <ClosingBanner
    title="Join the network of professionals around you"
    description="Become part of a community of skilled workers. Get job requests from customers near you, set your own prices, and get paid safely."
    className="lg:rounded-[50px]"
  />
)
