import Image from "next/image"
import { engineer } from "@/assets/site"
import { JoinButton } from "@/components/site/join-button"
// The mobile apps aren't out yet; bring the badges back when they are
// import { StoreBadges } from "@/components/site/store-badges"

export const ProfessionalsNetworkSection = () => (
  <section className="flex flex-col relative items-center justify-center w-full px-4 py-10 p-16 sm:px-16 xl:px-28 425xl:mb-12 sm:mb-28.5">
    <div className="flex justify-center w-full lg:max-w-[90%] text-primary-text mb-16 sm:mb-0">
      {/* content */}
      <div className="flex flex-col items-center justify-end">
        <div className="flex flex-col justify-end max-w-[90%] md:max-w-[80%]">
          <h2 className="font-semibold text-2xl 425xl:text-3xl sm:text-4xl sm:leading-11 text-primary-text text-center md:text-start mb-8">Join the network of professionals around you</h2>
          <p className="text-base 425xl:text-lg sm:text-xl text-primary-text/80 mb-4 text-center md:text-start">
            Become part of a community of skilled workers. Get job requests from customers near you, set your own prices, and get paid safely.
          </p>
          {/* <StoreBadges className="mt-8" /> */}
          <JoinButton role="ARTISAN" label="Join as an artisan" className="mt-6 self-center md:self-start" />
        </div>
      </div>
      {/* image */}
      <div className="hidden md:flex h-auto w-140">
        <Image src={engineer} alt="Professional worker with safety equipment" className="w-full h-full object-cover" />
      </div>
    </div>
  </section>
)
