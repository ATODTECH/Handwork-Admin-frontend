import type { SemanticTone } from "@/lib/tones"
import type { ReportReason, ReportStatus, ReportTargetType } from "@/types/account/reports"

export const MAX_REPORT_DETAILS = 2000
/** "Something else" needs this much explanation (`CreateReportSerializer`) */
export const MIN_OTHER_DETAILS = 10

/** In the order people are asked, with the labels the API uses */
export const REPORT_REASONS: { value: ReportReason, label: string, description: string }[] = [
  { value: "SCAM", label: "Scam or Fraud", description: "Trying to take money or personal details dishonestly" },
  { value: "OFF_PLATFORM", label: "Asked to Pay Outside Handwork Expert", description: "Bank transfer, cash or another app instead of paying here" },
  { value: "FAKE", label: "Fake or Misleading", description: "False claims, someone else's photos, or a made-up review" },
  { value: "HARASSMENT", label: "Harassment or Abuse", description: "Threats, insults or unwanted contact" },
  { value: "INAPPROPRIATE", label: "Inappropriate Content", description: "Offensive words or pictures" },
  { value: "SAFETY", label: "Safety Concern", description: "Something that could put someone in danger" },
  { value: "SPAM", label: "Spam", description: "Repeated, unrelated or advertising messages" },
  { value: "OTHER", label: "Something Else", description: "Tell us what happened" },
]

export const TARGET_NOUNS: Record<ReportTargetType, string> = {
  USER: "account",
  REQUEST: "request",
  OFFER: "offer",
  MESSAGE: "message",
  BOOKING: "booking",
  REVIEW: "review",
}

export const REPORT_STATUS: Record<ReportStatus, { label: string, tone: SemanticTone }> = {
  OPEN: { label: "Open", tone: "warning" },
  ACTIONED: { label: "Action Taken", tone: "success" },
  DISMISSED: { label: "Dismissed", tone: "neutral" },
}
