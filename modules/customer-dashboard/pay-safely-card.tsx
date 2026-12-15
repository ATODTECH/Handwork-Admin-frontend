import { HandCoins, Handshake, ShieldCheck } from "lucide-react"
import SectionCard from "@/components/account/section-card"
import StepList, { type Step } from "@/components/account/step-list"
import { RELEASE_AFTER_HOURS } from "@/lib/bookings"

const STEPS: Step[] = [
  { icon: Handshake, title: "Agree to a Price", text: "Your artisan reviews the job and accepts with a final price." },
  { icon: HandCoins, title: "Pay Once, Safely", text: "You pay Handwork Expert through Paystack, and we hold the money." },
  {
    icon: ShieldCheck,
    title: "Confirm When It's Done",
    text: `We only pay the artisan once you confirm, or ${RELEASE_AFTER_HOURS} hours after they finish if you don't report a problem.`,
  },
]

/** How payments work, so customers know what to expect before booking */
const PaySafelyCard = ({ className, titleClassName }: { className?: string, titleClassName?: string }) => (
  <SectionCard title="How Paying Works" description="Your money is protected until the job is done." className={className} titleClassName={titleClassName}>
    <StepList steps={STEPS} />
  </SectionCard>
)

export default PaySafelyCard
