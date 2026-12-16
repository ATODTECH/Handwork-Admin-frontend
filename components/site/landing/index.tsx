import type { ComponentType, ReactNode } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/** Big rounded call-to-action used across the landing page; pass to a shadcn Button's className */
export const ctaVariants = cva(
  "h-14 gap-2.5 rounded-[14px] px-7 text-[17px] font-semibold transition-colors [&_svg]:size-5",
  {
    variants: {
      tone: {
        orange: "bg-secondary-orange text-white hover:bg-secondary-orange/90",
        glass: "bg-white/20 text-white backdrop-blur-sm hover:bg-white/30",
        white: "bg-white text-secondary-blue hover:bg-white/90",
        navy: "bg-secondary-blue text-white hover:bg-secondary-blue/90",
        outline: "border border-white/70 bg-transparent text-white hover:bg-white/10",
      },
    },
    defaultVariants: { tone: "orange" },
  },
)

export type CtaTone = NonNullable<VariantProps<typeof ctaVariants>["tone"]>

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  /** `dark` for navy or orange backgrounds */
  tone?: "light" | "dark"
  align?: "start" | "center"
  className?: string
  introClassName?: string
  eyebrowClassName?: string
}

/** Orange eyebrow, big heading and an optional intro: the heading block every landing section starts with */
export const SectionHeading = ({ eyebrow, title, intro, tone = "light", align = "start", className, introClassName, eyebrowClassName }: SectionHeadingProps) => (
  <div className={cn("flex flex-col gap-4", align === "center" && "items-center text-center", className)}>
    <p className={cn("text-sm font-semibold uppercase tracking-[0.12em] text-secondary-orange sm:text-base", eyebrowClassName)}>
      {eyebrow}
    </p>
    <h2 className={cn("text-4xl font-bold leading-[1.07] tracking-[-0.02em] sm:text-5xl xl:text-6xl", tone === "dark" ? "text-white" : "text-site-ink")}>
      {title}
    </h2>
    {intro && (
      <p className={cn("text-base leading-[1.6] sm:text-[17px]", tone === "dark" ? "text-site-muted-dark" : "text-site-muted", introClassName)}>
        {intro}
      </p>
    )}
  </div>
)

/** Rounded square holding an icon: tinted when `active`, outlined otherwise */
export const IconTile = ({ icon: Icon, active = true, className }: { icon: ComponentType<{ className?: string }>, active?: boolean, className?: string }) => (
  <span
    className={cn(
      "flex size-14 shrink-0 items-center justify-center rounded-2xl transition-colors",
      active ? "bg-site-tint text-secondary-orange" : "border border-black/10 text-site-ink",
      className,
    )}
  >
    <Icon className="size-7" />
  </span>
)

/** Rounded pill label: `solid` on light backgrounds, `outline` on coloured ones */
export const Pill = ({ children, variant = "solid" }: { children: ReactNode, variant?: "solid" | "outline" }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-4 py-2 text-sm font-medium",
      variant === "solid" ? "bg-white text-site-ink" : "border border-white/70 text-white",
    )}
  >
    {children}
  </span>
)

/** Side padding shared by every landing section, matching the top bar */
export const sectionX = "px-4 sm:px-16 xl:px-28"

/** Full-width page section with the standard padding; set the background with className */
export const Section = ({ id, className, children }: { id?: string, className?: string, children: ReactNode }) => (
  <section id={id} className={cn("w-full py-16 sm:py-20 xl:py-26", sectionX, className)}>{children}</section>
)
