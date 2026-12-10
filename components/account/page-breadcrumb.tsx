import Link from "next/link"
import { ArrowLeft, ChevronRight } from "lucide-react"

interface PageBreadcrumbProps {
  /** The page one level up, which the back arrow goes to */
  parent: { label: string, href: string }
  current: string
}

/** "← Find an artisan › Artisan profile" above a page that sits under another */
const PageBreadcrumb = ({ parent, current }: PageBreadcrumbProps) => (
  <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px]">
    <Link
      href={parent.href}
      className="flex items-center gap-2 rounded-sm font-medium text-[#535E77] outline-none hover:text-secondary-blue focus-visible:ring-3 focus-visible:ring-hw-primary/40"
    >
      <ArrowLeft className="size-4" />
      {parent.label}
    </Link>
    <ChevronRight className="size-3 text-[#535E77]" aria-hidden />
    <span aria-current="page" className="font-semibold text-secondary-blue">
      {current}
    </span>
  </nav>
)

export default PageBreadcrumb
