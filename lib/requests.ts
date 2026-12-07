import type { SemanticTone } from "@/lib/tones"
import type { Fulfilment, JobRequest, JobType, MaterialsChoice, RequestStage, RequestThread, Urgency } from "@/types/account/requests"

/** Mirrors the API's limits on `POST /api/requests/{id}/attachments` */
export const REQUEST_MEDIA = {
  image: { accept: ["image/jpeg", "image/png", "image/webp"], maxBytes: 10 * 1024 * 1024, max: 8 },
  video: { accept: ["video/mp4", "video/quicktime", "video/webm"], maxBytes: 50 * 1024 * 1024, max: 2 },
  hint: "Photos (JPG, PNG, WebP) up to 10MB, videos (MP4, MOV, WebM) up to 50MB",
} as const

export const mediaKind = (type: string): "IMAGE" | "VIDEO" | null =>
  (REQUEST_MEDIA.image.accept as readonly string[]).includes(type)
    ? "IMAGE"
    : (REQUEST_MEDIA.video.accept as readonly string[]).includes(type)
      ? "VIDEO"
      : null

export const FULFILMENT_OPTIONS: { value: Fulfilment, label: string, description: string }[] = [
  { value: "ON_SITE", label: "At my place", description: "The artisan comes to you." },
  { value: "DELIVERY", label: "Made and delivered", description: "They make it and deliver it to you." },
  { value: "REMOTE", label: "Remotely", description: "No visit needed: online or by phone." },
]

export const URGENCY_OPTIONS: { value: Urgency, label: string }[] = [
  { value: "FLEXIBLE", label: "Flexible" },
  { value: "SOON", label: "Within a few days" },
  { value: "URGENT", label: "Urgent" },
]

export const urgencyLabel = (urgency: Urgency) => URGENCY_OPTIONS.find(({ value }) => value === urgency)?.label ?? urgency

/** Mirrors JobRequest.JOB_TYPE on the API. Emergencies are an urgency, not a job type */
export const JOB_TYPE_OPTIONS: { value: JobType, label: string }[] = [
  { value: "REPAIR", label: "Repair" },
  { value: "INSTALLATION", label: "Installation" },
  { value: "MAINTENANCE", label: "Maintenance" },
  { value: "NEW_CONSTRUCTION", label: "New construction" },
  { value: "REPLACEMENT", label: "Replacement" },
  { value: "CUSTOM_PRODUCTION", label: "Custom production" },
  { value: "INSPECTION", label: "Inspection" },
  { value: "CONSULTATION", label: "Consultation" },
  { value: "OTHER", label: "Other" },
]

/** Mirrors JobRequest.MATERIALS on the API */
export const MATERIALS_OPTIONS: { value: MaterialsChoice, label: string, description: string, short: string }[] = [
  { value: "CUSTOMER", label: "Labour only", description: "I already have the materials.", short: "Customer has the materials" },
  { value: "PROVIDER", label: "Labour and materials", description: "The artisan provides the materials.", short: "Artisan provides materials" },
  { value: "RECOMMEND", label: "Recommend materials", description: "Tell me what to buy.", short: "Wants advice on what to buy" },
  { value: "NONE", label: "No materials needed", description: "It's labour or advice only.", short: "No materials needed" },
]

export const jobTypeLabel = (jobType: JobType | "") => JOB_TYPE_OPTIONS.find(({ value }) => value === jobType)?.label ?? null

export const materialsLabel = (materials: MaterialsChoice | "") => MATERIALS_OPTIONS.find(({ value }) => value === materials)?.short ?? null

/**
 * Extra details worth asking for in each category (by the names in the API's catalogue), so providers can
 * quote properly. All optional; they're sent as `details`.
 */
export const CATEGORY_DETAILS: Record<string, { key: string, placeholder: string }[]> = {
  "Home Repairs and Maintenance": [
    { key: "Property type", placeholder: "e.g. 3-bedroom flat" },
    { key: "Size or dimensions", placeholder: "e.g. 2m × 1.5m wall" },
    { key: "Materials", placeholder: "e.g. I have the paint already" },
  ],
  "Electrical, Power and Cooling": [
    { key: "Equipment and brand", placeholder: "e.g. 1.5HP LG split AC, 3.5kVA inverter" },
    { key: "Property type", placeholder: "e.g. 3-bedroom flat" },
    { key: "What you've noticed", placeholder: "e.g. trips when the AC comes on" },
  ],
  "Building and Construction": [
    { key: "Property type", placeholder: "e.g. bungalow, fence, shop" },
    { key: "Size or dimensions", placeholder: "e.g. 50m fence, 2-storey" },
    { key: "Materials", placeholder: "e.g. I have the blocks and sand" },
  ],
  "Automotive and Vehicle Repairs": [
    { key: "Make and model", placeholder: "e.g. Toyota Corolla" },
    { key: "Year", placeholder: "e.g. 2012" },
    { key: "What you've noticed", placeholder: "e.g. warning light, noise when braking" },
  ],
  "Technology and Electronics": [
    { key: "Device or system", placeholder: "e.g. iPhone 12, HP laptop, office network" },
    { key: "Quantity", placeholder: "e.g. 5 computers" },
  ],
  "Fashion, Clothing and Crafts": [
    { key: "Size or measurements", placeholder: "e.g. UK 12, or chest 40in" },
    { key: "Fabric or material", placeholder: "e.g. Ankara, or I'll supply it" },
    { key: "Quantity", placeholder: "e.g. 2" },
  ],
  "Beauty and Personal Care": [
    { key: "Style", placeholder: "e.g. knotless braids, mid-back length" },
    { key: "Number of people", placeholder: "e.g. bride and 4 bridesmaids" },
  ],
  "Cleaning and Laundry": [
    { key: "Property type or items", placeholder: "e.g. 3-bedroom flat, 2 sofas" },
    { key: "How often", placeholder: "e.g. once, or every Saturday" },
  ],
  "Food and Catering": [
    { key: "Number of guests", placeholder: "e.g. 150" },
    { key: "Menu or dishes", placeholder: "e.g. jollof, fried rice, small chops" },
  ],
  "Furniture and Interior Decoration": [
    { key: "Room or item", placeholder: "e.g. living room, 6-seater dining table" },
    { key: "Size or dimensions", placeholder: "e.g. 4m × 5m room" },
  ],
  "Events, Printing and Media": [
    { key: "Event type", placeholder: "e.g. wedding, birthday, product launch" },
    { key: "Number of guests or copies", placeholder: "e.g. 200 guests, 500 flyers" },
  ],
  "Agriculture and Outdoor Services": [
    { key: "Land or farm size", placeholder: "e.g. 2 hectares, a small compound" },
    { key: "Crop or livestock", placeholder: "e.g. cassava" },
  ],
  "Transportation and Logistics": [
    { key: "What's being moved", placeholder: "e.g. 20 cartons of drinks, a 2-bedroom flat" },
    { key: "Weight or volume", placeholder: "e.g. about 300kg" },
    { key: "From and to", placeholder: "e.g. Ikeja to Lekki" },
  ],
  "Professional Experts and Consultants": [
    { key: "Project or business", placeholder: "e.g. 4-bedroom duplex in Lekki" },
    { key: "What you need from them", placeholder: "e.g. drawings for approval" },
  ],
  "Education and Vocational Training": [
    { key: "Subject or skill", placeholder: "e.g. JAMB maths, tiling" },
    { key: "Level and how often", placeholder: "e.g. SS2, twice a week" },
  ],
  "Equipment, Rentals and Industrial Services": [
    { key: "Equipment", placeholder: "e.g. concrete mixer, forklift" },
    { key: "How long", placeholder: "e.g. 3 days" },
  ],
  "Export Services": [
    { key: "Goods", placeholder: "e.g. dried hibiscus" },
    { key: "Quantity or weight", placeholder: "e.g. 2 tonnes" },
    { key: "Destination country", placeholder: "e.g. Germany" },
  ],
}

interface StageMeta {
  label: string
  tone: SemanticTone
  /** One line on what happens next, for the request page */
  hint: string
}

export const STAGE_META: Record<RequestStage, StageMeta> = {
  DRAFT: { label: "Draft", tone: "neutral", hint: "Only you can see this. Publish it so artisans can send offers." },
  PUBLISHED: { label: "Waiting for offers", tone: "info", hint: "Artisans who offer this service have been told. Offers will show up here." },
  RECEIVING_OFFERS: { label: "Receiving offers", tone: "brand", hint: "Compare the offers and accept the one that suits you best." },
  EXPIRED: { label: "Expired", tone: "neutral", hint: "This request stopped taking offers. Renew it to keep looking." },
  CLOSED: { label: "Closed", tone: "neutral", hint: "You closed this request." },
  OFFER_ACCEPTED: { label: "Offer accepted", tone: "info", hint: "You accepted an offer." },
  AWAITING_PAYMENT: { label: "Pay to confirm", tone: "warning", hint: "Pay for the offer you accepted to confirm the booking." },
  IN_PROGRESS: { label: "In progress", tone: "info", hint: "The job is booked. Follow it in My bookings." },
  AWAITING_APPROVAL: { label: "Confirm the job", tone: "warning", hint: "The artisan says the job is done. Confirm it in My bookings." },
  COMPLETED: { label: "Completed", tone: "success", hint: "The job is done and the artisan has been paid." },
  CANCELLED: { label: "Cancelled", tone: "neutral", hint: "The booking was cancelled." },
  DISPUTED: { label: "Problem reported", tone: "danger", hint: "We're holding the payment while our team looks into it." },
  REFUNDED: { label: "Refunded", tone: "neutral", hint: "We refunded your payment." },
}

export type RequestGroup = "all" | "open" | "booked" | "done" | "closed"

const GROUPS: Record<Exclude<RequestGroup, "all">, RequestStage[]> = {
  open: ["DRAFT", "PUBLISHED", "RECEIVING_OFFERS"],
  booked: ["OFFER_ACCEPTED", "AWAITING_PAYMENT", "IN_PROGRESS", "AWAITING_APPROVAL", "DISPUTED"],
  done: ["COMPLETED", "REFUNDED"],
  closed: ["CLOSED", "EXPIRED", "CANCELLED"],
}

export const filterRequests = (requests: JobRequest[], group: RequestGroup) =>
  group === "all" ? requests : requests.filter(({ stage }) => GROUPS[group].includes(stage))

/** The customer can still change it (no offer accepted yet) */
export const isEditable = ({ status }: JobRequest) => status === "DRAFT" || status === "OPEN"

/** What happens next, for the request page. A private request went to one provider, not to everyone who matches */
export const stageHint = ({ stage, visibility }: Pick<JobRequest, "stage" | "visibility">) =>
  visibility === "PRIVATE" && stage === "PUBLISHED"
    ? "Only the artisan you chose can see this. Their offer will show up here."
    : STAGE_META[stage].hint

/** "₦10,000 – ₦25,000", "Up to ₦25,000", "Flexible"… */
export const budgetLabel = (
  { budget_min, budget_max, budget_flexible }: Pick<JobRequest, "budget_min" | "budget_max" | "budget_flexible">,
  format: (amount: string) => string,
) => {
  const range =
    budget_min && budget_max
      ? budget_min === budget_max ? format(budget_min) : `${format(budget_min)} – ${format(budget_max)}`
      : budget_max ? `Up to ${format(budget_max)}` : budget_min ? `From ${format(budget_min)}` : null
  if (!range) return "Open to offers"
  return budget_flexible ? `${range} (flexible)` : range
}

/** A request chat with every message read: what marking it read leaves in the cache */
export const markAllRead = (thread: RequestThread | undefined) =>
  thread && { ...thread, messages: thread.messages.map((message) => ({ ...message, is_read: true })) }

/**
 * In the request form, "Not listed" in the Category list and "Something else" in the Service list. Either one
 * asks the customer to type the service they need; the API stores it as `custom_service`.
 */
export const UNLISTED = -1

/** What a request is for: its services' names, or the service the customer typed */
export const requestServiceLabel = (services: string[], customService: string) =>
  [...services, ...(customService ? [customService] : [])].join(", ")
