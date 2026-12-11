import { cn } from "cn"

const ORANGE = "#F56F46"

/** The roof over H W E (Handwork Expert). Letters take the text colour; the roof is always brand orange */
export const LogoMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 58 42" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("h-9 w-auto shrink-0", className)}>
    <path d="M3 16L29 3L55 16" stroke={ORANGE} strokeWidth="4" />
    <path
      d="M8 21V39M18 21V39M8 30H18M22 21L25.5 39L28.5 29L31.5 39L35 21M40 21V39M40 21H49M40 30H47M40 39H49"
      stroke="currentColor"
      strokeWidth="3.5"
    />
  </svg>
)

/**
 * HWExpert: the roof over "HW" (text colour) followed by "Expert" (brand orange), and with `tagline`
 * "HANDWORK EXPERT" spelled out underneath. Text lengths are fixed so the logo is the same width
 * whatever the font's metrics; the tagline is only readable at about 64px tall (h-16) or more.
 */
export const LogoWordmark = ({ tagline = false, className }: { tagline?: boolean, className?: string }) => (
  <svg
    viewBox={`0 0 153 ${tagline ? 62 : 48}`}
    aria-hidden
    className={cn("h-9 w-auto shrink-0", className)}
    style={{ fontFamily: "var(--font-poppins), ui-sans-serif, system-ui, sans-serif" }}
  >
    <polyline points="3,14 26,3 49,14" fill="none" stroke={ORANGE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="0" y="42" fontSize="32" fontWeight="700" fill="currentColor" textLength="51" lengthAdjust="spacingAndGlyphs">HW</text>
    <text x="52" y="42" fontSize="32" fontWeight="600" fill={ORANGE} textLength="101" lengthAdjust="spacingAndGlyphs">Expert</text>
    {tagline && (
      <text x="1" y="60" fontSize="11" fontWeight="500" fill="currentColor" textLength="151">HANDWORK EXPERT</text>
    )}
  </svg>
)

interface LogoProps {
  /** `light` for navy or dark backgrounds, `dark` for white ones */
  tone?: "light" | "dark"
  /**
   * `full`: HWExpert with "HANDWORK EXPERT" underneath, where there's room (h-16 or more);
   * `wordmark`: HWExpert alone, for headers and sidebars; `mark`: the roof over HWE, for tight spots
   */
  variant?: "full" | "wordmark" | "mark"
  className?: string
}

/** The Handwork Expert logo, labelled for screen readers */
export const Logo = ({ tone = "dark", variant = "full", className }: LogoProps) => (
  <span role="img" aria-label="Handwork Expert" className={cn("inline-flex select-none", tone === "light" ? "text-white" : "text-secondary-blue")}>
    {variant === "mark" ? <LogoMark className={className} /> : <LogoWordmark tagline={variant === "full"} className={className} />}
  </span>
)

export default Logo
