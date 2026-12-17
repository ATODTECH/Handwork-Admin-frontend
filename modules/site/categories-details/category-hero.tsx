import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import CategoryVisual from "@/components/shared/category-visual"
import { Section } from "@/components/site/landing"
import { Button } from "@/components/ui/button"
import { CATEGORY_LINKS } from "./data"

/** Navy banner naming the category. Its extra bottom padding is for the search card, which overlaps it */
export const CategoryHero = ({ id, category }: { id: string, category: string }) => {
  const link = CATEGORY_LINKS.find((item) => item.id === id)

  return (
    <Section className="bg-secondary-blue pt-24 pb-24 sm:pt-32 sm:pb-28 xl:pt-36 xl:pb-32">
      <div className="flex items-center justify-between gap-10 lg:gap-16">
        <div className="flex min-w-0 flex-col items-start gap-5">
          <Button
            variant="outline"
            render={<Link href="/categories" />}
            nativeButton={false}
            className="rounded-full border-white/40 bg-transparent px-4 text-white hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft data-icon="inline-start" />
            All categories
          </Button>
          <h1 className="text-4xl font-bold leading-[1.07] tracking-[-0.02em] text-white sm:text-5xl xl:text-6xl">{category}</h1>
          {link && <p className="max-w-150 text-base leading-[1.6] text-site-muted-dark sm:text-lg">{link.description}</p>}
        </div>
        {link && (
          <div className="relative hidden aspect-4/3 w-64 shrink-0 overflow-hidden rounded-3xl md:block lg:w-90 xl:w-110">
            <CategoryVisual image={link.image} icon={link.icon} loading="eager" sizes="(min-width: 1280px) 440px, (min-width: 1024px) 360px, (min-width: 768px) 256px, 0px" />
          </div>
        )}
      </div>
    </Section>
  )
}
