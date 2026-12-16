import Image from "next/image"
import Link from "next/link"
import { Logo } from "@/components/logo"
import { ACCOUNT_ROUTES } from "@/lib/routes"
import { SITE_CONTACT, WHATSAPP_URL } from "@/lib/site-contact"
import { NewsletterForm } from "./newsletter-form"

const footerLinks = [
  {
    title: "For Customers",
    links: [
      { title: "Find an Expert", url: "/categories" },
      { title: "Browse Services", url: "/categories" },
      { title: "Post a Request", url: ACCOUNT_ROUTES.customerNewRequest },
      { title: "How it Works", url: "/#how-it-works" },
    ],
  },
  {
    title: "For Professionals",
    links: [
      { title: "Become an Expert", url: `${ACCOUNT_ROUTES.register}?role=artisan` },
      { title: "Artisan Login", url: ACCOUNT_ROUTES.login },
    ],
  },
  {
    title: "Company",
    links: [
      { title: "About Us", url: "/about-us" },
      { title: "Contact Us", url: "/contact" },
    ],
  },
  {
    title: "Help & Support",
    links: [
      { title: "FAQs", url: "/faq" },
      { title: "Report an Issue", url: "/contact#report" },
      { title: "Email Support", url: `mailto:${SITE_CONTACT.email}` },
    ],
  },
  {
    title: "Legal",
    links: [
      { title: "Terms and Conditions", url: "/terms" },
      { title: "Privacy Policy", url: "/policy" },
    ],
  },
]

const socialLinks = [
  { icon: "/icons/whatsapp.png", url: WHATSAPP_URL, alt: "WhatsApp" },
  { icon: "/icons/facebook.png", url: "https://facebook.com", alt: "Facebook" },
  { icon: "/icons/instagram.png", url: "https://instagram.com", alt: "Instagram" },
  { icon: "/icons/youtube.png", url: "https://youtube.com", alt: "YouTube" },
  { icon: "/icons/telegram.png", url: "https://t.me", alt: "Telegram" },
]

const groupTitle = "text-[13px] font-semibold uppercase tracking-[0.12em] text-secondary-orange"

export const Footer = () => (
  <footer className="flex w-full flex-col gap-16 bg-secondary-blue px-4 pt-20 text-white sm:px-16 xl:px-28">
    <NewsletterForm />

    <div className="grid gap-12 lg:grid-cols-[28.75rem_1fr] lg:gap-16">
      {/* Brand */}
      <div className="flex flex-col gap-5">
        <Link href="/" className="w-fit" aria-label="Handwork Expert home">
          <Logo tone="light" className="h-16" />
        </Link>
        <p className="text-2xl leading-7.25 font-medium text-secondary-orange">Trusted Hands. Expert Work.</p>
        <p className="text-[15px] leading-6 text-site-muted-dark">Connecting skilled talent, customer needs and economic opportunities.</p>
        <div className="flex flex-col gap-3 pt-1">
          <h2 className={groupTitle}>Connect with us</h2>
          <div className="flex flex-wrap gap-2.5">
            {socialLinks.map((item) => (
              <a key={item.alt} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.alt} className="flex size-8 items-center justify-center rounded-[7px] bg-white transition-opacity hover:opacity-85">
                <Image src={item.icon} draggable={false} height={18} width={18} alt="" className="size-4.5 object-contain" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3">
        {footerLinks.map(({ title, links }) => (
          <nav key={title} aria-label={title} className="flex flex-col gap-4.5">
            <h2 className={groupTitle}>{title}</h2>
            {links.map((link) => (
              <Link key={link.title} href={link.url} className="w-fit text-[15px] leading-5.5 text-[#E5E7EB] hover:text-secondary-orange">
                {link.title}
              </Link>
            ))}
          </nav>
        ))}
      </div>
    </div>

    <div className="flex flex-col gap-3 border-t border-white/12 py-7 text-sm text-site-muted-dark sm:flex-row sm:items-center sm:justify-between">
      <span>&copy; {new Date().getFullYear()} Handwork Expert. All rights reserved.</span>
      <span>{SITE_CONTACT.city}</span>
    </div>

    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="flex fixed bottom-5 right-3 z-50 bg-hw-base-white rounded-lg p-1 shadow"
    >
      <Image src="/icons/whatsapp.png" alt="" draggable={false} height={24} width={24} className="h-8 sm:h-10 w-auto cursor-pointer" />
    </a>
  </footer>
)
