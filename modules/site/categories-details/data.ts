import type { StaticImageData } from "next/image"
import {
  Briefcase, Car, Cpu, Drill, GraduationCap, HardHat, HeartHandshake, Package, PartyPopper, Scissors, Ship, Sofa,
  Sparkles, Sprout, Truck, Utensils, WashingMachine, Wrench, Zap, type LucideIcon,
} from "lucide-react"
import {
  agriculture, automotive, clothingStore, construction, electrician, engineer, exportServices, farmEquipment, homesProperty,
  interior, loading, logisticsWarehousing, techIT,
} from "@/assets/site"

interface CategoryLink {
  /** Slug for /categories/[id]. Keep existing ones as they are: they're in links and search results */
  id: string
  /** Matches a category in the API's catalogue (`services/catalog.py`) */
  name: string
  icon: LucideIcon
  /** Categories without a photo show their icon instead */
  image?: StaticImageData
  description: string
}

/** Category slugs used in /categories/[id], the nav, the footer and the dashboards */
export const CATEGORY_LINKS: readonly CategoryLink[] = [
  {
    id: "property",
    name: "Home Repairs and Maintenance",
    icon: Wrench,
    image: homesProperty,
    description: "Plumbers, carpenters, painters, locksmiths, upholsterers, glass fitters and handymen.",
  },
  {
    id: "electrical",
    name: "Electrical, Power and Cooling",
    icon: Zap,
    image: electrician,
    description: "Electricians, generator, solar and inverter technicians, and AC and fridge repairers.",
  },
  {
    id: "construction",
    name: "Building and Construction",
    icon: HardHat,
    image: construction,
    description: "Masons, builders, roofers, tilers, POP installers, welders and borehole drillers.",
  },
  {
    id: "automotive",
    name: "Automotive and Vehicle Repairs",
    icon: Car,
    image: automotive,
    description: "Mechanics, auto electricians, vulcanizers, panel beaters, car wash and towing.",
  },
  {
    id: "tech-IT",
    name: "Technology and Electronics",
    icon: Cpu,
    image: techIT,
    description: "Phone, laptop and TV repairs, CCTV, networking, websites, software and IT support.",
  },
  {
    id: "fashion",
    name: "Fashion, Clothing and Crafts",
    icon: Scissors,
    image: clothingStore,
    description: "Tailors, fashion designers, shoemakers, and bag, bead and jewellery makers.",
  },
  {
    id: "beauty",
    name: "Beauty and Personal Care",
    icon: Sparkles,
    description: "Hairdressers, braiders, barbers, makeup artists, nail and lash technicians, and spas.",
  },
  {
    id: "cleaning",
    name: "Cleaning and Laundry",
    icon: WashingMachine,
    description: "Home and office cleaners, laundry, dry cleaning, fumigation and pest control.",
  },
  {
    id: "food",
    name: "Food and Catering",
    icon: Utensils,
    description: "Cooks, caterers, bakers, cake makers and small chops.",
  },
  {
    id: "furniture",
    name: "Furniture and Interior Decoration",
    icon: Sofa,
    image: interior,
    description: "Furniture makers, interior designers, curtains, blinds and wallpaper.",
  },
  {
    id: "events",
    name: "Events, Printing and Media",
    icon: PartyPopper,
    description: "Event planners and decorators, photographers, DJs, MCs, printers and designers.",
  },
  {
    id: "agriculture",
    name: "Agriculture and Outdoor Services",
    icon: Sprout,
    image: agriculture,
    description: "Gardeners, landscapers, farm workers, farm managers and irrigation.",
  },
  {
    id: "logistics",
    name: "Transportation and Logistics",
    icon: Truck,
    image: logisticsWarehousing,
    description: "Movers, dispatch riders, truck and driver hire, and goods transport.",
  },
  {
    id: "professionals",
    name: "Professional Experts and Consultants",
    icon: Briefcase,
    image: engineer,
    description: "Architects, engineers, surveyors, property and project managers, and consultants.",
  },
  {
    id: "training",
    name: "Education and Vocational Training",
    icon: GraduationCap,
    description: "Tutors, trade training, apprenticeships, computer and music lessons, and coaching.",
  },
  {
    id: "domestic",
    name: "Health, Wellness and Domestic Assistance",
    icon: HeartHandshake,
    description: "Fitness trainers, housekeepers and help around the home.",
  },
  {
    id: "equipment",
    name: "Equipment, Rentals and Industrial Services",
    icon: Drill,
    image: farmEquipment,
    description: "Tool and machinery hire, equipment operators, and industrial repairs and servicing.",
  },
  {
    id: "labour",
    name: "General Labour and Errands",
    icon: Package,
    image: loading,
    description: "Extra hands for general work, and someone to run errands for you.",
  },
  {
    id: "export",
    name: "Export Services",
    icon: Ship,
    image: exportServices,
    description: "Freight forwarding, customs clearing, export paperwork and packaging.",
  },
]

/** The category's name for a slug, or undefined for an unknown slug */
export const categoryName = (id: string) => CATEGORY_LINKS.find((link) => link.id === id)?.name

/** The slug for a category name from the API, if the site has a page for it */
export const categorySlug = (name: string) => CATEGORY_LINKS.find((link) => link.name.toLowerCase() === name.toLowerCase())?.id

/** Filters a category page opens with, read back from its URL */
export interface CategoryFilters {
  query?: string
  serviceId?: number | null
  state?: string | null
}

/** A category page, opened with a search, service or state already chosen */
export const categoryHref = (slug: string, { query, serviceId, state }: CategoryFilters = {}) => {
  const params = new URLSearchParams()
  if (query?.trim()) params.set("q", query.trim())
  if (serviceId) params.set("service", String(serviceId))
  if (state) params.set("state", state)
  const search = params.toString()
  return search ? `/categories/${slug}?${search}` : `/categories/${slug}`
}
