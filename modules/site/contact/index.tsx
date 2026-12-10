"use client"

import { contactHero } from "@/assets/site"
import { PageHero } from "@/components/site/page-hero"
import { ContentContactIndex } from "./content"

/** The contact page shows straight away; the form talks to the API only when it's sent */
const ContactIndex = () => {
  return (
    <>
      <PageHero image={contactHero}>
        <div className="relative flex flex-col items-center w-full max-w-[80%] py-10 425xl:py-20 md:py-30 lg:pt-40 lg:pb-21 gap-6 text-center">
          <span className="text-xs font-semibold tracking-[0.18em] uppercase text-secondary-orange">Contact Handwork Expert</span>
          <h1 className="text-4xl 425xl:text-5xl sm:text-6xl lg:text-[4rem] font-bold leading-tight text-primary-white">
            We&rsquo;re Here <span className="text-secondary-orange">for You.</span>
          </h1>
          <p className="w-full lg:max-w-[60%] text-lg lg:text-xl text-primary-white/85">
            Have a question, need help, or want to share feedback? Our team is here to support you every step of the way.
          </p>
        </div>
      </PageHero>
      <ContentContactIndex />
    </>
  )
}

export default ContactIndex
