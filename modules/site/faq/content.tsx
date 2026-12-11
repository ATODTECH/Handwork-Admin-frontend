"use client"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { JoinNetwork } from "@/components/site/join-network";


interface FaqItem {
  question: string;
  answer: string;
}

interface FaqGroup {
  title: string;
  items: FaqItem[];
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Getting started",
    items: [
      {
        question: "What is Handwork Expert?",
        answer:
          "Handwork Expert is a marketplace in Nigeria that connects customers with verified artisans: plumbers, electricians, tailors, mechanics, cleaners and more. You can post a request and compare offers, or book an artisan directly, and your payment is held safely until the job is done.",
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
    title: "For customers",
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
    title: "For artisans",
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
    title: "Payments and safety",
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
];

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-xl px-5 bg-white">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-[1rem] 425xl:text-lg font-semibold text-primary-text">{item.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="shrink-0 text-[#858585]"
        >
          <Plus size={18} strokeWidth={2.5} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 font-normal text-sm 425xl:text-[1rem] leading-relaxed text-black">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ContentFAQIndex = () => {
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQ_GROUPS[0].items[0].question);

  const handleToggle = (question: string) => {
    setOpenQuestion((prev) => (prev === question ? null : question));
  };

  return (
    <section className="w-full flex flex-col items-center relative px-4 p-16 sm:px-16 xl:px-28 bg-[#FCFCFC]">
      <div className="flex flex-col w-full lg:max-w-[90%] items-center">
        <div className="flex flex-col items-center w-[90%] md:w-full my-16">
          <h3 className="font-semibold text-center text-2xl 425xl:text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-14 tracking-[2%] text-secondary-orange mb-6.25">Frequently Asked Questions</h3>
          <p className=" text-[#858585] tracking-[2%] text-center text-sm 425xl:text-[1rem] max-w-[95%] 425xl:max-w-[80%] md:max-w-[50%]">
            Have questions? Here you’ll find the answers most valued by our customers, along with access to step-by-step instructions and support.
          </p>
        </div>

        <div className="flex flex-col gap-12 w-full my-16">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title} className="flex flex-col gap-4">
              <h4 className="text-xl 425xl:text-2xl font-semibold text-primary-text">{group.title}</h4>
              {group.items.map((item) => (
                <AccordionItem
                  key={item.question}
                  item={item}
                  isOpen={openQuestion === item.question}
                  onToggle={() => handleToggle(item.question)}
                />
              ))}
            </div>
          ))}
        </div>

        <JoinNetwork />
      </div>
    </section>
  )
}

export default ContentFAQIndex