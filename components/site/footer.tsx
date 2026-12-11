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
      { title: "Find an expert", url: "/categories" },
      { title: "Browse services", url: "/categories" },
      { title: "Post a request", url: ACCOUNT_ROUTES.customerNewRequest },
      { title: "How it works", url: "/#how-it-works" },
    ],
  },
  {
    title: "For Professionals",
    links: [
      { title: "Become an expert", url: `${ACCOUNT_ROUTES.register}?role=artisan` },
      { title: "Artisan login", url: ACCOUNT_ROUTES.login },
    ],
  },
  {
    title: "Company",
    links: [
      { title: "About us", url: "/about-us" },
      { title: "Contact us", url: "/contact" },
    ],
  },
  {
    title: "Help & Support",
    links: [
      { title: "FAQs", url: "/faq" },
      { title: "Report an issue", url: "/contact#report" },
      { title: "Email support", url: `mailto:${SITE_CONTACT.email}` },
    ],
  },
  {
    title: "Legal",
    links: [
      { title: "Terms and conditions", url: "/terms" },
      { title: "Privacy policy", url: "/policy" },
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

export const Footer = () => (
  <footer className="flex flex-col relative justify-center w-full px-4 py-12 sm:px-16 sm:py-16 xl:px-28 bg-secondary-blue text-hw-base-white">
    {/* Brand and newsletter */}
    <div className="grid w-full gap-10 border-b border-white/15 pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
      <div className="flex flex-col gap-4">
        <Link href="/" className="w-fit" aria-label="Handwork Expert home">
          <Logo tone="light" className="h-16" />
        </Link>
        <p className="text-2xl font-semibold">
          Trusted Hands. <span className="text-secondary-orange">Expert Work.</span>
        </p>
        <p className="max-w-md text-sm leading-6 text-white/70">Connecting skilled talent, customer needs and economic opportunities.</p>
      </div>
      <NewsletterForm />
    </div>

    {/* Links */}
    <div className="grid w-full grid-cols-2 gap-x-6 gap-y-10 py-10 md:grid-cols-3 lg:grid-cols-6">
      {footerLinks.map(({ title, links }) => (
        <nav key={title} aria-label={title} className="flex flex-col gap-3">
          <h2 className="mb-1 text-base font-semibold text-secondary-orange">{title}</h2>
          {links.map((link) => (
            <Link key={link.title} href={link.url} className="w-fit text-sm text-white/80 hover:text-secondary-orange">
              {link.title}
            </Link>
          ))}
        </nav>
      ))}
      <div className="flex flex-col gap-3">
        <h2 className="mb-1 text-base font-semibold text-secondary-orange">Connect With Us</h2>
        <div className="flex flex-wrap gap-3">
          {socialLinks.map((item) => (
            <a key={item.alt} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.alt} className="flex size-9 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20">
              <Image src={item.icon} draggable={false} height={20} width={20} alt="" className="size-5 object-contain" />
            </a>
          ))}
        </div>
      </div>
    </div>

    <div className="flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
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
