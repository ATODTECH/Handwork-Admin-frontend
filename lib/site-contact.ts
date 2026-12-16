/** How to reach the Handwork Expert team, shared by the contact page and footer */
export const SITE_CONTACT = {
  phone: "+23430601026",
  hours: { days: "Monday to Saturday", time: "8:00 AM to 5:30 PM (WAT)" },
  email: "support@handworkexpert.com",
  city: "Lagos, Nigeria",
  address: "No 40, Babs-Williams Close, off San bus stop, Lekki",
}

const WHATSAPP_NUMBER = "2347072814869"
// Prefilled in WhatsApp; the visitor can edit it before sending
const WHATSAPP_MESSAGE = "Hello Handwork Expert, I'd like some help with..."

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
