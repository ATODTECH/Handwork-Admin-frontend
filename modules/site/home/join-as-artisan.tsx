"use client"

import Image from "next/image"
import { cn } from "cn"
import { landingArtisanPhoto } from "@/assets/site"
import { ctaVariants, Pill, SectionHeading, sectionX } from "@/components/site/landing"
import { JoinButton } from "@/components/site/join-button"
import { useAccountProfile } from "@/hooks/site/use-auth"
import { authDialog } from "@/hooks/site/use-auth-dialog"

const perks = ["Job requests near you", "Set your own prices", "Get paid safely"]

export const JoinAsArtisan = () => {
  const profile = useAccountProfile()

  return (
    <section className={cn("w-full bg-secondary-orange py-20 xl:py-26", sectionX)}>
      <div className="mx-auto grid max-w-405 items-center gap-12 lg:grid-cols-[1fr_minmax(0,45rem)] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading
            eyebrow="Join as an artisan"
            title="Join The Network of Professionals Around You"
            intro="Become part of a community of skilled workers. Get job requests from customers near you, set your own prices, and get paid safely."
            tone="dark"
            eyebrowClassName="text-white"
            introClassName="max-w-155 text-white sm:text-lg sm:leading-7.25"
          />
          <div className="flex flex-wrap gap-2.5">
            {perks.map((perk) => <Pill key={perk} variant="outline">{perk}</Pill>)}
          </div>
          <div className="flex flex-wrap items-center gap-7 pt-1">
            <JoinButton
              role="ARTISAN"
              label="Create Your Artisan Profile"
              signedInLabel="Go to your dashboard"
              className={ctaVariants({ tone: "white" })}
            />
            {!profile && (
              <button
                type="button"
                onClick={() => authDialog.login()}
                className="cursor-pointer text-base font-semibold text-white underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-3 focus-visible:ring-white/60"
              >
                Artisan Login
              </button>
            )}
          </div>
        </div>
        <div className="relative mx-auto aspect-720/863 w-full max-w-180 overflow-hidden rounded-3xl">
          <Image src={landingArtisanPhoto} alt="A smiling artisan holding a spirit level" fill sizes="(min-width: 1024px) 720px, 90vw" className="object-cover" />
        </div>
      </div>
    </section>
  )
}
