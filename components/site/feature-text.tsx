import type { ReactNode } from "react"
import { cn } from "cn"

type FeatureTextProps = {
  title: ReactNode
  description: ReactNode
  /** Heading level for the title, to fit under the section heading */
  as?: "h3" | "h4"
  /** Light text, for use on the navy panels */
  dark?: boolean
  className?: string
}

/**
 * A card or list item's title with its line of text. The title is larger, bolder and full colour,
 * the text lighter and muted, so the two read apart at a glance.
 */
export const FeatureText = ({ title, description, as: Heading = "h3", dark, className }: FeatureTextProps) => (
  <div className={cn("flex flex-col gap-1.5", className)}>
    <Heading className={cn("text-lg font-bold leading-snug sm:text-xl", dark ? "text-primary-white" : "text-primary-text")}>{title}</Heading>
    <p className={cn("text-sm font-normal leading-6 sm:text-base", dark ? "text-primary-white/70" : "text-primary-text/70")}>{description}</p>
  </div>
)
