import type { ReactNode } from "react"
import { ArrowRight, Mail, MapPin, MessageSquare, Phone, type LucideIcon } from "lucide-react"
import { cn } from "cn"
import { contactHero } from "@/assets/site"
import { JoinNetworkBanner } from "@/components/site/closing-banner"
import { ctaVariants, IconTile, Section, SectionHeading } from "@/components/site/landing"
import { PhotoHero } from "@/components/site/photo-hero"
import { Button } from "@/components/ui/button"
import { SITE_CONTACT, WHATSAPP_URL } from "@/lib/site-contact"
import { ContactForm } from "./contact-form"

const WORKING_HOURS = `${SITE_CONTACT.hours.days}, ${SITE_CONTACT.hours.time}`

interface ContactMethod {
  icon: LucideIcon
  title: string
  detail: ReactNode
  description: string
  /** Makes the whole card a link */
  href?: string
  external?: boolean
  /** The orange card */
  highlighted?: boolean
}

const [emailUser, emailDomain] = SITE_CONTACT.email.split("@")

const methods: ContactMethod[] = [
  { icon: Phone, title: "Call us", detail: SITE_CONTACT.phone, description: WORKING_HOURS, href: `tel:${SITE_CONTACT.phone.replace(/\s/g, "")}` },
  {
    icon: MessageSquare,
    title: "Chat on WhatsApp",
    detail: <span className="flex items-center gap-2.5">Start a chat <ArrowRight aria-hidden className="size-5" /></span>,
    description: `Message us on ${SITE_CONTACT.phone} and we will reply there.`,
    href: WHATSAPP_URL,
    external: true,
    highlighted: true,
  },
  // Narrow cards break the address before the @ instead of mid-word
  { icon: Mail, title: "Email us", detail: <>{emailUser}<wbr />@{emailDomain}</>, description: "Write to us any time.", href: `mailto:${SITE_CONTACT.email}` },
  { icon: MapPin, title: "Our location", detail: SITE_CONTACT.city, description: SITE_CONTACT.address },
]

const MethodCard = ({ icon, title, detail, description, href, external, highlighted }: ContactMethod) => (
  <li className={cn("relative flex flex-col gap-3.5 rounded-3xl p-6 min-[90rem]:p-7 min-[112.5rem]:p-9", highlighted ? "bg-secondary-orange text-white" : "bg-white text-site-ink")}>
    <IconTile icon={icon} className={cn("mb-4 size-16 [&_svg]:size-8", highlighted && "bg-white/18 text-white")} />
    <h3 className={cn("text-[13px] font-semibold tracking-[0.12em] uppercase", !highlighted && "text-secondary-blue")}>{title}</h3>
    <div className="text-[17px] leading-6.5 font-bold tracking-[-0.01em] min-[112.5rem]:text-[19px]">
      {href ? (
        <a
          href={href}
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          className="outline-none after:absolute after:inset-0 after:rounded-3xl hover:underline focus-visible:after:ring-3 focus-visible:after:ring-secondary-blue/50"
        >
          {detail}
        </a>
      ) : detail}
    </div>
    <p className={cn("text-base leading-6.25", !highlighted && "text-site-muted")}>{description}</p>
  </li>
)

const ContactIndex = () => (
  <>
    <PhotoHero
      image={contactHero}
      eyebrow="Contact Handwork Expert"
      title={<>We&rsquo;re Here for You.</>}
      intro="Have a question, need help or want to share feedback? Reach out and our team will get back to you."
    >
      <Button className={cn(ctaVariants({ tone: "orange" }), "mt-2 text-secondary-blue")} render={<a href="#report" />} nativeButton={false}>
        Send a Message
        <ArrowRight />
      </Button>
    </PhotoHero>

    {/* Contact methods */}
    <Section className="bg-site-cream">
      <div className="flex flex-col gap-12">
        <SectionHeading eyebrow="Support at Your Fingertips" title="Pick The Way That Suits You" />
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {methods.map((method) => <MethodCard key={method.title} {...method} />)}
        </ul>
      </div>
    </Section>

    {/* Message form; the footer's "Report an Issue" links to #report */}
    <Section id="report" className="scroll-mt-16 bg-white">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 min-[90rem]:grid-cols-[minmax(0,52fr)_minmax(0,98fr)] min-[90rem]:gap-30 min-[90rem]:px-10">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Send a message"
            title="Get in Touch"
            intro="Tell us what you need and we will point you to the right person. We usually reply within working hours."
            className="gap-6"
            introClassName="sm:text-lg"
          />
          <p className="flex items-center gap-3.5 rounded-[11px] bg-site-tint px-5.5 py-4.5 text-base font-medium text-secondary-orange">
            <Phone aria-hidden className="size-6 shrink-0" />
            {WORKING_HOURS}
          </p>
        </div>
        <ContactForm />
      </div>
    </Section>

    <Section className="bg-white pt-0 sm:pt-0 xl:pt-0">
      <JoinNetworkBanner />
    </Section>
  </>
)

export default ContactIndex
