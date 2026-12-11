import { navTarget, type TourStep } from "@/components/account/product-tour"
import { ACCOUNT_ROUTES } from "@/lib/routes"

export const CUSTOMER_TOUR_ID = "customer"
export const ARTISAN_TOUR_ID = "artisan"

const HEADER = '[data-tour="header-actions"]'

export const CUSTOMER_TOUR: TourStep[] = [
  {
    title: "Welcome to Handwork Expert 👋",
    description: "Here's a quick look around, so you know where everything is. It takes less than a minute.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.customerRequests),
    title: "Post a request, get offers",
    description:
      "Describe the job, add photos, your location and budget. Verified artisans send you offers with their price and timing, and you pick the one you like.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.customerArtisans),
    title: "Or find an artisan yourself",
    description: "Browse artisans by category, check their reviews and work photos, then request a quote or book them directly.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.customerMessages),
    title: "Chat before you decide",
    description: "Ask artisans questions about their offer. Once you book, the conversation continues here.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.customerBookings),
    title: "Track your bookings",
    description: "Pay, follow the job's progress, confirm when it's done, or report a problem if something isn't right.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.customerPayments),
    title: "Your money is safe",
    description: "You pay Handwork Expert, not the artisan. We hold the payment until you confirm the job is done.",
  },
  {
    element: HEADER,
    title: "Notifications and your account",
    description: "New offers, messages and booking updates show up here. Your profile and settings are in the menu next to it.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.customerSupport),
    title: "We're here to help",
    description: "Questions about a booking or your account? Open Help & support. You can take this tour again from there too.",
  },
]

export const ARTISAN_TOUR: TourStep[] = [
  {
    title: "You're approved! 🎉",
    description: "Welcome to Handwork Expert. Here's a quick look at how to find jobs and get paid.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.artisanFindWork),
    title: "Find work",
    description: "Customers' requests for the services you offer show up here. Save the ones you like and send an offer with your price and timing.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.artisanOffers),
    title: "Keep track of your offers",
    description: "See which offers are waiting, accepted or turned down. You can revise or withdraw an offer until it's accepted.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.artisanJobs),
    title: "Job requests",
    description: "Customers can also book you directly. Accept with your price or decline, then start and finish the job here.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.artisanMessages),
    title: "Talk to customers",
    description: "Answer questions about a request or a booking. Keep everything on Handwork Expert so you're protected.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.artisanSchedule),
    title: "Your schedule",
    description: "Your upcoming jobs, day by day, so you never miss one.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.artisanEarnings),
    title: "Get paid",
    description:
      "When a customer confirms a job, your pay (minus our 10% fee) goes to your wallet. Withdraw it to your bank, or ask for an advance on a paid job to buy materials.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.artisanReviews),
    title: "Build your reputation",
    description: "Customers review you after each job. Reply to say thanks; good reviews help you win more work.",
  },
  {
    element: navTarget(ACCOUNT_ROUTES.artisanSupport),
    title: "We're here to help",
    description: "Questions about a job or payout? Open Help & support. You can take this tour again from there too.",
  },
]
