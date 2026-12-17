import { accountArea } from "@/lib/routes"
import { isAccountRole, type AccountRole } from "@/lib/auth/session"

/** How each side is written in labels ("Switch to Customer"), and mid-sentence ("your artisan side") */
export const SIDES: Record<AccountRole, { label: string, name: string, withArticle: string }> = {
  USER: { label: "Customer", name: "customer", withArticle: "a customer" },
  ARTISAN: { label: "Artisan", name: "artisan", withArticle: "an artisan" },
}

const ALL_SIDES: AccountRole[] = ["USER", "ARTISAN"]

export const otherSide = (side: AccountRole): AccountRole => (side === "USER" ? "ARTISAN" : "USER")

/** "Customer", "Artisan" or "Customer and Artisan", for staff */
export const sidesLabel = (sides: AccountRole[]) =>
  ALL_SIDES.filter((side) => sides.includes(side)).map((side) => SIDES[side].label).join(" and ")

/** The same for someone on a report or a support request */
export const personSides = ({ role, sides }: { role: string, sides?: AccountRole[] }) =>
  sides?.length ? sidesLabel(sides) : isAccountRole(role) ? SIDES[role].label : role

/** Which sides an account has, as staff see it */
export const userSides = ({ customer_since, artisan_since, role }: { customer_since?: string | null, artisan_since?: string | null, role: AccountRole }) => {
  const sides: AccountRole[] = []
  if (customer_since) sides.push("USER")
  if (artisan_since) sides.push("ARTISAN")
  return sides.length ? sides : [role]
}

/** Which side a dashboard path belongs to; null for anything else, so only dashboard pages are ever followed */
export const sideOfPath = (path: string | null | undefined): AccountRole | null => {
  const pathname = path?.split(/[?#]/)[0]
  if (!pathname || pathname.includes("..") || pathname.includes("\\")) return null
  return ALL_SIDES.find((side) => pathname === accountArea(side) || pathname.startsWith(`${accountArea(side)}/`)) ?? null
}

/** `?switch=` on a dashboard page: a page on the person's other side that they tried to open */
export const SWITCH_PARAM = "switch"
