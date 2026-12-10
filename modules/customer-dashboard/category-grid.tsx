import Link from "next/link"
import { ArrowUpRight, LayoutGrid } from "lucide-react"
import CategoryVisual from "@/components/shared/category-visual"
import { ACCOUNT_ROUTES } from "@/lib/routes"
import { CATEGORY_LINKS } from "@/modules/site/categories-details/data"

const tileClass = "group relative flex aspect-4/3 overflow-hidden rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-hw-primary/50"

interface CategoryGridProps {
  /** Show only the first few categories, without the "Browse all" tile */
  limit?: number
}

/** Photo tiles opening Find an artisan, filtered to that category */
const CategoryGrid = ({ limit }: CategoryGridProps) => (
  <div className={`grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5 ${limit ? "" : "sm:grid-cols-3"}`}>
    {CATEGORY_LINKS.slice(0, limit).map(({ id, name, image, icon }) => (
      <Link key={id} href={{ pathname: ACCOUNT_ROUTES.customerArtisans, query: { category: name } }} className={tileClass}>
        <CategoryVisual
          image={image}
          icon={icon}
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 45vw"
          imageClassName="transition-transform duration-500 group-hover:scale-105"
          iconClassName="-translate-y-3"
        />
        <span className="absolute inset-0 bg-linear-to-t from-secondary-blue/90 via-secondary-blue/30 to-transparent" />
        <span className="relative mt-auto flex w-full items-end justify-between gap-2 p-3.5">
          <span className="text-sm leading-tight font-semibold text-white">{name}</span>
          <ArrowUpRight className="size-4 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
        </span>
      </Link>
    ))}
    {!limit && <Link href={ACCOUNT_ROUTES.customerArtisans} className={`${tileClass} items-center justify-center bg-[#FEF1ED] text-hw-primary ring-1 ring-hw-primary/15`}>
      <span className="flex flex-col items-center gap-2 text-sm font-semibold">
        <span className="flex size-11 items-center justify-center rounded-xl bg-white shadow-sm transition-transform group-hover:scale-110">
          <LayoutGrid className="size-5" />
        </span>
        Browse all
      </span>
    </Link>}
  </div>
)

export default CategoryGrid
