import { cn } from "cn"

/** The roof over H W E (Handwork Expert). Letters take the text colour; the roof is always brand orange */
export const LogoMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 58 42" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("h-9 w-auto shrink-0", className)}>
    <path d="M3 16L29 3L55 16" stroke="#F56F46" strokeWidth="4" />
    <path
      d="M8 21V39M18 21V39M8 30H18M22 21L25.5 39L28.5 29L31.5 39L35 21M40 21V39M40 21H49M40 30H47M40 39H49"
      stroke="currentColor"
      strokeWidth="3.5"
    />
  </svg>
)

interface LogoProps {
  /** `light` for navy or dark backgrounds, `dark` for white ones */
  tone?: "light" | "dark"
  className?: string
}

/** The Handwork Expert logo: the HWE mark alone, labelled for screen readers */
export const Logo = ({ tone = "dark", className }: LogoProps) => (
  <span role="img" aria-label="Handwork Expert" className={cn("inline-flex select-none", tone === "light" ? "text-white" : "text-secondary-blue")}>
    <LogoMark className={className} />
  </span>
)

export default Logo
