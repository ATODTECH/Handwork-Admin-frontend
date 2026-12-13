import { LockKeyhole, MessageCircleMore, ShieldCheck } from "lucide-react"
import { cn } from "cn"
import { IconTile, SectionHeading, sectionX } from "@/components/site/landing"

const commitments = [
  { icon: ShieldCheck, title: "Background Checked", description: "Every professional is verified for skills and trustworthiness." },
  { icon: LockKeyhole, title: "Secure Transactions", description: "Payments are safe, and completion is guaranteed." },
  { icon: MessageCircleMore, title: "Customer Support", description: "Dedicated help whenever you need it." },
]

export const TrustFactorsSection = () => (
  <section className={cn("w-full bg-white py-20 xl:py-26", sectionX)}>
    <div className="grid gap-12 lg:grid-cols-[minmax(0,38.5rem)_1fr] lg:gap-16 xl:gap-35">
      <SectionHeading
        eyebrow="Why Handwork Expert"
        title="Services Guaranteed. Trust Built In."
        intro="Every job on the platform is backed by three commitments, so you can book without second thoughts."
        introClassName="max-w-120"
      />
      <ul className="flex flex-col">
        {commitments.map(({ icon, title, description }) => (
          <li key={title} className="flex gap-6 border-t border-site-line py-7 last:border-b">
            <IconTile icon={icon} />
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-bold text-site-ink sm:text-2xl">{title}</h3>
              <p className="text-base leading-6.5 text-site-muted">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
