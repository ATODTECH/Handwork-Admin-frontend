import { ShieldCheck } from "lucide-react"
import { cn } from "cn"
import { formatActivityDate } from "@/lib/format"

interface AdvanceAcknowledgementProps {
  /** The words the customer ticked, as the API stored them */
  text: string
  at: string | null
  /** "you" on the customer's own booking; otherwise "The customer" */
  who?: "you" | "customer"
  className?: string
}

/** What the customer agreed to when confirming an advance, and when: evidence for staff if the job goes wrong */
const AdvanceAcknowledgement = ({ text, at, who = "customer", className }: AdvanceAcknowledgementProps) => {
  if (!text || !at) return null
  return (
    <div className={cn("flex items-start gap-2 rounded-lg bg-muted/60 px-3 py-2 text-xs text-hw-grey-700", className)}>
      <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-hw-secondary" />
      <p className="leading-relaxed">
        <span className="font-medium text-hw-grey-900">
          {who === "you" ? "You" : "The customer"} confirmed {formatActivityDate(at)}, ticking:
        </span>{" "}
        &ldquo;{text}&rdquo;
      </p>
    </div>
  )
}

export default AdvanceAcknowledgement
