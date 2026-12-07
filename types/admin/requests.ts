import type {
  Fulfilment, JobType, MaterialsChoice, OfferStatus, RequestAttachment, RequestDetails, RequestStage, Urgency,
} from "@/types/account/requests"
import type { ReportPerson } from "./reports"

/** `?status=` on `GET /api/admin/requests` */
export type RequestFilter = "open" | "booked" | "closed" | "draft" | "unlisted"

export type RequestCounts = Record<RequestFilter | "all", number>

/** From `GET /api/admin/requests` (staff only); amounts in naira as decimal strings */
export interface RequestForStaff {
  id: number
  reference: string
  title: string
  category: string | null
  category_id: number | null
  services: string[]
  /** A service we don't list, typed by the customer. Staff move it onto a real one with `assign-service`. */
  custom_service: string
  customer: ReportPerson
  job_type: JobType | ""
  materials: MaterialsChoice | ""
  fulfilment: Fulfilment
  state: string
  city: string
  budget_min: string | null
  budget_max: string | null
  budget_flexible: boolean
  deadline: string | null
  urgency: Urgency
  visibility: "PUBLIC" | "PRIVATE"
  /** The one provider a private request went to */
  target_provider: ReportPerson | null
  status: "DRAFT" | "OPEN" | "ACCEPTED" | "CLOSED"
  stage: RequestStage
  /** Offers still in play (waiting or accepted) */
  offer_count: number
  open_reports: number
  booking_id: number | null
  published_at: string | null
  expires_at: string | null
  closed_at: string | null
  close_reason: string
  created_at: string
  updated_at: string
}

export interface OfferForStaff {
  id: number
  request: number
  provider: ReportPerson
  price: string
  description: string
  completion_days: number
  materials_included: boolean
  labour_included: boolean
  additional_charges: string
  warranty: string
  assumptions: string
  is_estimate: boolean
  valid_until: string | null
  status: OfferStatus
  viewed_at: string | null
  rejection_note: string
  revision_count: number
  open_reports: number
  created_at: string
  updated_at: string
}

/** From `GET /api/admin/requests/{id}`: the full text, address, files and every offer */
export interface RequestDetailForStaff extends RequestForStaff {
  description: string
  details: RequestDetails
  address: string
  landmark: string
  attachments: RequestAttachment[]
  offers: OfferForStaff[]
}

/** From `GET /api/admin/requests/unlisted`: what customers typed, grouped by name and category, most asked for first */
export interface UnlistedService {
  name: string
  category_id: number | null
  /** Null when the customer chose "Not listed" */
  category: string | null
  count: number
  latest: string
}

/** Move a request for an unlisted service onto an existing service or a new one */
export interface AssignServicePayload {
  id: number
  service?: number
  new_service?: string
  description?: string
  category?: number | null
  /** Also move every open or draft request that typed the same name */
  same_name: boolean
}

export interface AssignServiceResult {
  moved: number
  service: { id: number, name: string }
  request: RequestDetailForStaff
}

export interface StaffAction {
  id: number
  reason: string
}
