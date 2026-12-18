/** How to reach the HandWorkExpert team, shared by the contact page and footer */
export const SITE_CONTACT = {
  phone: "+234 916 786 9172",
  hours: { days: "Monday to Saturday", time: "8:00 AM to 5:30 PM (WAT)" },
  email: "support@handworkexpert.com",
  city: "Lagos, Nigeria",
  address: "No 40, Babs-Williams Close, off San bus stop, Lekki",
}

/** The phone number also takes WhatsApp messages; its links want digits only */
const WHATSAPP_NUMBER = SITE_CONTACT.phone.replace(/\D/g, "")
// Prefilled in WhatsApp; the visitor can edit it before sending
const WHATSAPP_MESSAGE = "Hello HandWorkExpert, I'd like some help with..."

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
