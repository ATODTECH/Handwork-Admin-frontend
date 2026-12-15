import type { SemanticTone } from "@/lib/tones"
import type { AdvanceRequest, AdvanceStatus } from "@/types/account/advances"

type Viewer = "customer" | "artisan" | "staff"

const STATUS: Record<AdvanceStatus, { tone: SemanticTone, label: Record<Viewer, string> }> = {
  PENDING: { tone: "warning", label: { customer: "Needs Your Answer", artisan: "Waiting for the Customer", staff: "With the Customer" } },
  APPROVED: { tone: "info", label: { customer: "Confirmed", artisan: "Confirmed: being released", staff: "Ready to Release" } },
  RELEASED: { tone: "success", label: { customer: "Released", artisan: "Released", staff: "Released" } },
  DECLINED: { tone: "neutral", label: { customer: "You Declined", artisan: "Declined", staff: "Customer Declined" } },
  REJECTED: { tone: "danger", label: { customer: "Not Approved", artisan: "Not Approved", staff: "Rejected" } },
  CANCELLED: { tone: "neutral", label: { customer: "Cancelled", artisan: "Cancelled", staff: "Cancelled" } },
}

export const advanceStatus = (status: AdvanceStatus, viewer: Viewer) => ({ tone: STATUS[status].tone, label: STATUS[status].label[viewer] })

export const OPEN_ADVANCE: AdvanceStatus[] = ["PENDING", "APPROVED"]

/** The request still being decided, if any (only one can be open per job) */
export const openAdvance = (requests: AdvanceRequest[] | undefined) => requests?.find(({ status }) => OPEN_ADVANCE.includes(status))

/** Ready-made reasons an artisan can start from */
export const ADVANCE_REASONS = ["To buy materials for the job", "To buy parts and fittings", "To hire tools or equipment", "Transport for materials"]
