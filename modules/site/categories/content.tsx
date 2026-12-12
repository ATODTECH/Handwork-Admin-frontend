"use client"

import { useState } from "react"
import Link from "next/link"
import CategoryVisual from "@/components/shared/category-visual"
import { CATEGORY_LINKS } from "@/modules/site/categories-details/data"
import { Pagination } from "@/components/site/pagination"

const categories = CATEGORY_LINKS.map(({ id, name, image, icon, description }) => ({ name: id, image, icon, category: name, caption: description }))

const PAGE_SIZE = 5

export const CategoriesContent = () => {
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(categories.length / PAGE_SIZE)
  const start = (page - 1) * PAGE_SIZE
  const visible = categories.slice(start, start + PAGE_SIZE)

  return (
    <section className="w-full flex items-center relative px-4 p-16 sm:px-16 xl:px-28 bg-primary-white">
      <div className="flex flex-col gap-30 items-center w-full my-16">
        <div className="flex flex-col items-center w-full max-w-[90%]">
          <h3 className="font-semibold text-center text-2xl 425xl:text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-14 text-secondary-orange w-[80%] lg:w-[70%] mb-6.25">Discover Our Full Range Of Services</h3>
          <p className="text-[#858585] tracking-[2%] text-center text-[1rem]">
            Find verified artisans across Nigeria, from plumbers and tailors to mechanics and developers. Pick a category to see who&apos;s available.
          </p>
        </div>
        <div className="flex flex-col 425xl:items-center sm:items-start text-primary-text w-full gap-13.25">
          {visible.map((item) => (
            <div key={item.name} id={item.name} className="flex justify-end h-full min-h-16 py-5 px-4.25 shadow-[0px_0px_4px_2px_#E6E6E640] rounded-[1.25rem] 425xl:max-w-[80%] sm:max-w-full">
              <div className="flex flex-col justify-end w-full sm:max-w-[60%] pb-10">
                <div className="flex items-center mb-4 gap-4 lg:gap-2">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <CategoryVisual image={item.image} icon={item.icon} sizes="48px" iconClassName="size-6" />
                  </div>
                  <h4 className="text-lg sm:text-xl leading-snug font-bold">{item.category}</h4>
                </div>
                <p className="text-sm sm:text-base leading-6 font-normal text-primary-text/70 w-full sm:w-[80%] lg:w-[70%] mb-6">{item.caption}</p>
                <Link href={`/categories/${item.name}`} className="w-fit text-sm font-bold text-secondary-orange underline-offset-4 hover:underline lg:hidden">
                  View All Service
                </Link>
              </div>
              <div className="hidden sm:flex relative aspect-4/3 self-center sm:w-[35%] max-w-[40%] rounded-2xl overflow-hidden">
                <CategoryVisual image={item.image} icon={item.icon} sizes="(min-width: 640px) 30vw, 0px" />
                <div className="absolute h-full w-full bg-[#17215333] top-0"></div>
                <Link
                  href={`/categories/${item.name}`}
                  className="hidden lg:flex absolute bottom-5 left-1/2 -translate-x-1/2 bg-secondary-orange text-primary-white py-1.75 px-5 text-[.75rem] tracking-[2%] font-bold rounded-full leading-6 outline-0 cursor-pointer text-nowrap"
                >
                  View All Service
                </Link>
              </div>
            </div>
          ))}
          <div className="flex w-full justify-center">
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        </div>
      </div>
    </section>
  )
}
