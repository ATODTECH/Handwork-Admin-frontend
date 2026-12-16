import Link from "next/link"
import { ArrowRight, Search } from "lucide-react"
import { cn } from "cn"
import { ctaVariants } from "@/components/site/landing"
import { Button } from "@/components/ui/button"

/** Orange "Find an Expert" link to the categories page */
export const FindExpertButton = ({ leadingIcon, className }: { leadingIcon?: boolean, className?: string }) => (
  <Button className={cn(ctaVariants({ tone: "orange" }), "w-fit", className)} render={<Link href="/categories" />} nativeButton={false}>
    {leadingIcon && <Search data-icon="inline-start" />}
    Find an Expert
    {!leadingIcon && <ArrowRight data-icon="inline-end" />}
  </Button>
)
