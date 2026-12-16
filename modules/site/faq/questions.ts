import { Compass, LockKeyhole, Ruler, UserRound, type LucideIcon } from "lucide-react"

interface FaqItem {
  question: string
  answer: string
}

interface FaqTopic {
  /** Anchor the topic list links to */
  id: string
  icon: LucideIcon
  title: string
  items: FaqItem[]
}

export const faqTopics: FaqTopic[] = [
  {
    id: "getting-started",
    icon: Compass,
    title: "Getting Started",
    items: [
      {
        question: "What is Handwork Expert?",
        answer:
          "Handwork Expert is a Nigerian marketplace that connects customers with verified artisans. Your payment is held safely until the job is done.",
      },
      {
        question: "How does it work?",
        answer:
          "Post a request describing what you need (with photos or videos, location, budget and deadline). Approved artisans who offer that service send you offers with their price, timing and what's included. Compare them, chat with the artisans, and accept the one you like. You then pay through Handwork Expert, the artisan does the job, and they're paid once you confirm it's done.",
      },
      {
        question: "How much does it cost to use?",
        answer:
          "It's free for customers to sign up, post requests and receive offers. You only pay the price you agree with the artisan. Artisans pay a 10% service fee, taken from the job's payment when they're paid.",
      },
      {
        question: "Is there a mobile app?",
        answer:
          "You can use everything on our website from your phone or computer: sign up, post requests, send offers, chat, pay and manage your jobs from your dashboard.",
      },
    ],
  },
  {
    id: "for-customers",
    icon: UserRound,
    title: "For Customers",
    items: [
      {
        question: "How do I book an artisan?",
        answer:
          "Either post a request and choose from the offers you receive, or find an artisan in a category, open their profile and use Request a quote to send the job to them alone, or View & book to book them directly.",
      },
      {
        question: "What if the service I need isn't listed?",
        answer:
          "Choose \"Something else\" in a category, or \"Not listed / Other\" as the category, and type what you need. Your request still goes to artisans who can help, and we may add the service to our list.",
      },
      {
        question: "Can I talk to an artisan before I accept their offer?",
        answer:
          "Yes. You can message any artisan who has sent you an offer to ask questions or agree details. Once you accept an offer, the conversation continues on your booking.",
      },
      {
        question: "Who can see my address and personal details?",
        answer:
          "Artisans looking at your request see your first name, the job details and your state and city. Your surname, full address and any photos you mark as private are only shown to the artisan whose offer you accept.",
      },
      {
        question: "What if I'm not satisfied with the job?",
        answer:
          "Use Report a problem on the booking before you confirm the job is done. This keeps your payment on hold while our team looks into it, and we'll either refund you (in full or in part) or pay the artisan. If you neither confirm nor report a problem within 48 hours of the artisan marking the job done, it's treated as complete.",
      },
      {
        question: "Can I leave a review?",
        answer:
          "Yes. Once a job is complete and the artisan has been paid, you can rate it from 1 to 5 stars and add a comment. You can edit your review for 14 days, or until the artisan replies.",
      },
    ],
  },
  {
    id: "for-artisans",
    icon: Ruler,
    title: "For Artisans",
    items: [
      {
        question: "How do I sign up as an artisan?",
        answer:
          "Sign up on our website as an artisan, then complete onboarding from your dashboard: your NIN and a photo of your ID, where you work, the services you offer with your prices and work photos, and the bank account you'll be paid into. Our team reviews your details, and once you're approved customers can find and book you.",
      },
      {
        question: "Are the artisans verified?",
        answer:
          "Yes. Every artisan's identity and details are checked by our team before they appear to customers or can send offers. Customer reviews, which can only be left after a paid job, help you see the quality of their work.",
      },
      {
        question: "How do I find jobs?",
        answer:
          "Once you're approved, Find work in your dashboard shows open requests for the services you offer. You can save requests, message customers and send an offer with your price, timing and what's included. Customers can also send you a private quote request or book you directly.",
      },
      {
        question: "Can I set my own rates?",
        answer:
          "Yes. You set a price range on your profile, and you choose the price for each job in the offer you send or when you accept a booking.",
      },
      {
        question: "How do I get paid?",
        answer:
          "When the customer confirms the job (or 48 hours pass after you mark it done with no problem reported), the price minus our 10% fee is added to your Handwork Expert wallet. You can then withdraw it to your bank account; our team approves each withdrawal and it's sent through Paystack.",
      },
      {
        question: "Can I get part of the money before the job is finished?",
        answer:
          "Yes. Once a job is paid, you can ask for an advance (for example, to buy materials) of up to half of what the customer paid, saying what it's for. The customer confirms it, our team releases it, and it's taken off what you receive when the job is complete.",
      },
    ],
  },
  {
    id: "payments-and-safety",
    icon: LockKeyhole,
    title: "Payments and Safety",
    items: [
      {
        question: "How do I pay?",
        answer:
          "You pay the full agreed price once, through Paystack, using the payment options it offers, such as card or bank transfer. Always pay through Handwork Expert, never to the artisan directly: payments made outside the platform aren't protected.",
      },
      {
        question: "Is my money safe?",
        answer:
          "Yes. We hold your payment until you confirm the job is done, and if something goes wrong you can report a problem so the money stays on hold while we sort it out.",
      },
      {
        question: "Is my payment information secure?",
        answer:
          "Card and bank payments are handled by Paystack, a licensed payment processor. We never see or store your full card details. Read our Privacy Policy to learn how we protect your data.",
      },
      {
        question: "What is Refer & earn?",
        answer:
          "Invite friends with your link from Refer & earn in your dashboard. When a customer you invite has their first job completed, you get 5% off your next booking. When an artisan you invite completes their first job, you pay a 5% fee instead of 10% on your next job.",
      },
      {
        question: "How do I report someone or get help?",
        answer:
          "Use the Report button on a profile, offer, message, booking or review that breaks our rules, and our team will review it. For anything else, open Help & support in your dashboard, or use our Contact page if you don't have an account.",
      },
    ],
  },
]
