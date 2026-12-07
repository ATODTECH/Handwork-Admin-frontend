import { categoriesHero } from "@/assets/site"
import { PageHero } from "@/components/site/page-hero"
import { CategorySearch } from "./category-search"

export const ForegroundCategories = () => (
  <PageHero image={categoriesHero} imageAlt="Professional tradesperson at work" className="">
    <div className="flex flex-col justify-end items-center text-center text-primary-text relative z-10 w-full">
      <div className="max-w-[80%] lg:max-w-2xl py-10 425xl:py-20 md:py-30 lg:pt-40 lg:pb-21">
        <h1 className="text-4xl 425xl:text-5xl sm:text-6xl lg:text-[4rem] font-bold leading-tight text-primary-white">What can we do for you today?</h1>
      </div>

      <CategorySearch />
    </div>
  </PageHero>
)
