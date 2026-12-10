import Image from "next/image"
import { CircleCheck } from "lucide-react"
import { phones } from "@/assets/site"
import { JoinButton } from "@/components/site/join-button"
// The mobile apps aren't out yet; bring the badges back when they are
// import { StoreBadges } from "@/components/site/store-badges"

const perks = [
  "Post a request in a few minutes",
  "Compare prices from artisans near you",
  "Pay safely and only release it when the job is done",
]

export const ProHandyAppSection = () => (
  <section className="flex relative justify-center w-full px-4 py-10 p-16 sm:px-16 xl:px-28 425xl:mb-12 sm:mb-28.5">
    <div className="flex flex-col-reverse md:grid grid-cols-2 relative w-full max-w-[80%] lg:max-w-[80%] gap-15 md:gap-8 lg:gap-15 mb-16 sm:mb-0">
      <div className="flex relative h-fit 425xl:w-[80%] mx-auto lg:mx-0 lg:h-auto md:w-auto">
        <Image src={phones} alt="Handwork Expert on a phone" className="h-full w-full" />
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex flex-col gap-6">
          <h2 className="font-semibold text-2xl text-center 425xl:text-3xl sm:text-4xl md:leading-12 md:text-start text-primary-text">Book an artisan from any phone</h2>
          <p className="text-base 425xl:text-lg sm:text-xl text-primary-text/80 text-center md:text-start">
            No app to download. Handwork Expert works right in your browser, so you can find, book and pay for help wherever you are.
          </p>
          <ul className="flex flex-col gap-3 self-center md:self-start">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-base sm:text-lg text-primary-text">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-secondary-orange" />
                {perk}
              </li>
            ))}
          </ul>
          {/* <StoreBadges className="gap-4 lg:flex-wrap" /> */}
          <JoinButton role="USER" label="Get started, it's free" signedInLabel="Go to your dashboard" className="self-center md:self-start mt-2" />
        </div>
      </div>
    </div>
  </section>
)
