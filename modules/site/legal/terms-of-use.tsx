import Link from "next/link"
import { LegalDocument, LegalList, LegalSubsection, type LegalSection } from "@/components/site/legal/legal-document"
import { SITE_CONTACT } from "@/lib/site-contact"
import { LEGAL_LAST_UPDATED } from "./constants"

const email = (
  <a href={`mailto:${SITE_CONTACT.email}`} className="font-semibold text-hw-secondary">
    {SITE_CONTACT.email}
  </a>
)

const privacyLink = <Link href="/policy" className="font-semibold text-hw-secondary">Privacy Policy</Link>

const SECTIONS: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to these terms",
    content: (
      <>
        <p>
          These Terms and Conditions (&ldquo;Terms&rdquo;) are a binding agreement between you and Handwork Expert, a product of ATOD
          Technology (&ldquo;Handwork Expert&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), for your use of our website{" "}
          <a href="https://www.handworkexpert.com" className="font-semibold text-hw-secondary">www.handworkexpert.com</a>, the customer and
          artisan dashboards, our mobile app and related services (the &ldquo;Services&rdquo;).
        </p>
        <p>
          By creating an account or using the Services, you confirm that you are at least 18 years old, can enter into a binding contract,
          and agree to these Terms and our {privacyLink}. If you do not agree, do not use the Services.
        </p>
      </>
    ),
  },
  {
    id: "definitions",
    title: "Key words",
    content: (
      <LegalList
        items={[
          <><b>Customer</b>: someone who uses the Services to get work done.</>,
          <><b>Artisan</b>: a service provider (for example a plumber, electrician, tailor or mechanic) who offers services through Handwork Expert.</>,
          <><b>Request</b>: a description of a job a customer posts, publicly or privately to one artisan.</>,
          <><b>Offer</b>: an artisan&apos;s proposed price and terms for a request.</>,
          <><b>Booking</b>: an agreed job between a customer and an artisan, created when a customer accepts an offer or an artisan accepts a direct booking.</>,
        ]}
      />
    ),
  },
  {
    id: "our-role",
    title: "Our role",
    content: (
      <>
        <p>
          Handwork Expert is a marketplace. We help customers and artisans find each other, agree a job, pay and get paid safely. We check
          artisans&apos; identity before they can be found, but <b>artisans are independent and are not our employees or agents</b>. The
          contract for the work itself is between the customer and the artisan.
        </p>
        <p>
          The artisan is responsible for the quality, safety and legality of their work, and for any licences, tools and materials it needs.
          We do not guarantee any artisan&apos;s work, but we hold the customer&apos;s payment until the job is confirmed and help settle
          problems as set out below.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "Your account",
    content: (
      <LegalList
        items={[
          "You must give accurate, current information and keep it up to date. One person may hold one account, as either a customer or an artisan.",
          "Keep your password secret. You are responsible for everything done through your account. Tell us at once if you think someone else has used it.",
          "Your email address can't be changed after sign-up, and an email address or phone number can only be used for one account.",
        ]}
      />
    ),
  },
  {
    id: "artisan-verification",
    title: "Artisan onboarding and approval",
    content: (
      <>
        <p>Before customers can find or book you, you must complete onboarding and be approved by our staff. Onboarding asks for:</p>
        <LegalList
          items={[
            "your NIN and a photo of a valid ID (NIN slip or card, driver's licence or international passport);",
            "where you work (state, city and address);",
            "the services you offer, your experience, price range, working days and work photos;",
            "the bank account your earnings will be paid into, which must be in your own name.",
          ]}
        />
        <p>
          We may approve your account, ask you for changes, or withdraw an approval, and we will tell you why. Changing your ID or location
          sends your account back for review. You must only list services you are qualified to provide and only upload photos of your own work.
        </p>
      </>
    ),
  },
  {
    id: "requests-offers",
    title: "Requests and offers",
    content: (
      <>
        <LegalSubsection title="Customers">
          <LegalList
            items={[
              "You can post a request describing the job, with photos or videos, location, budget and deadline. A public request is shown to approved artisans who offer a matching service; a private request (Request a quote) goes only to the artisan you choose.",
              "If the service you need isn't listed, you can describe it yourself. We may move your request to a matching listed service and will tell you if we do.",
              "A published request takes offers for 30 days, and you can renew or close it at any time.",
              "Accepting an offer creates a booking at the offer's price and turns down the other offers on that request.",
              "Your surname, address and any photos you mark as private are only shown to the artisan whose offer you accept.",
            ]}
          />
        </LegalSubsection>
        <LegalSubsection title="Artisans">
          <LegalList
            items={[
              "Only approved artisans can see public requests and send offers, and only for services they offer.",
              "An offer must state your price and what it includes. If you mark it as an estimate, say clearly what could change the price.",
              "You may revise or withdraw an offer until it is accepted; the customer is told of any change.",
              "Customers can also book you directly. You may accept a direct booking with a price, or decline it.",
            ]}
          />
        </LegalSubsection>
      </>
    ),
  },
  {
    id: "payments",
    title: "Payments",
    content: (
      <>
        <LegalList
          items={[
            "Customers pay Handwork Expert, never the artisan directly. Payment is made once, for the full agreed price, through Paystack.",
            "We hold the payment until the job is complete. Holding it does not make us a bank, and no interest is earned or paid on it.",
            "Before paying, a customer may decline the artisan's price and cancel the booking at no cost. If a booking that came from a request is cancelled before payment, the request takes offers again.",
            "Prices are in Nigerian naira and include everything the artisan agreed to provide, unless the offer listed extra charges.",
          ]}
        />
        <p>
          <b>Do not arrange or pay for a job found on Handwork Expert outside the platform.</b> Payments made outside Handwork Expert are not
          held, protected or refundable by us, and doing so may lead to your account being suspended.
        </p>
      </>
    ),
  },
  {
    id: "completion",
    title: "Completing a job",
    content: (
      <LegalList
        items={[
          "The artisan marks the job as started and then as done.",
          "The customer then confirms the job is complete. If the customer neither confirms nor reports a problem within 48 hours of the artisan marking it done, the job is treated as confirmed.",
          "Once a job is confirmed, the payment is released to the artisan's wallet, less our fee and any advance already paid.",
        ]}
      />
    ),
  },
  {
    id: "fees",
    title: "Our fees",
    content: (
      <>
        <p>
          Using Handwork Expert is free for customers. When a job is released, we keep a <b>service fee of 10% of the price</b>, and the
          artisan receives the rest. Rewards under Refer &amp; earn can lower this fee or the customer&apos;s price (see below).
        </p>
        <p>We may change our fees with notice. A change does not affect a booking that was already agreed.</p>
      </>
    ),
  },
  {
    id: "advances",
    title: "Advances",
    content: (
      <LegalList
        items={[
          "Once a booking is paid, and until the job is marked done, the artisan may ask for part of the payment in advance (for example, to buy materials), saying what it is for.",
          "All advances on a job together can't exceed 50% of what the customer paid, and only one request can be open at a time.",
          "The customer is asked to confirm the advance is genuine, and our staff then decide whether to release it. Either may decline.",
          "A released advance is paid to the artisan's wallet or bank account and is deducted from what the artisan receives when the job is released.",
          "If the job is refunded, the customer is refunded what they paid less any released advance, unless we recover the advance from the artisan. Artisans agree that we may take a released advance back from their wallet balance in that case.",
        ]}
      />
    ),
  },
  {
    id: "problems-refunds",
    title: "Problems, cancellations and refunds",
    content: (
      <>
        <LegalList
          items={[
            "From payment until the artisan is paid, the customer can report a problem with the job. This holds the payment until our staff have looked into it.",
            "Our staff will look at the booking, its messages and anything both sides send us, and then refund the customer in full or in part, or release the payment to the artisan.",
            "Refunds go back through Paystack to the original payment method. How long they take depends on your bank.",
            "Once a payment has been released to the artisan, we cannot refund it through the platform.",
          ]}
        />
        <p>Our decision on a reported problem settles how the money we hold is paid out. It does not take away any rights you have under Nigerian law, including consumer protection law.</p>
      </>
    ),
  },
  {
    id: "wallet",
    title: "Artisan wallet and withdrawals",
    content: (
      <LegalList
        items={[
          "Your earnings and released advances are added to your Handwork Expert wallet.",
          "You can withdraw your wallet balance to your verified bank account. Each withdrawal is checked by our staff and sent through Paystack. Only one withdrawal can be open at a time.",
          "If a transfer fails, the money goes back to your wallet.",
          "We may hold a withdrawal, or money in a wallet, while we look into suspected fraud, a reported problem or a breach of these Terms.",
          "You are responsible for any tax due on your earnings.",
        ]}
      />
    ),
  },
  {
    id: "referrals",
    title: "Refer & earn",
    content: (
      <>
        <LegalList
          items={[
            "A customer who invites another customer gets 5% off their next booking. An artisan who invites another artisan pays a 5% fee instead of 10% on their next job.",
            "The reward is earned when the invited person's first job is paid out, and is used automatically on your next booking or job.",
            "Only customer-to-customer and artisan-to-artisan invitations count, one reward per invited person. The invited person gets no reward.",
            "If a booking that used a reward is cancelled before payment or refunded, the reward is given back.",
          ]}
        />
        <p>Rewards have no cash value. We may withhold rewards and suspend accounts used to abuse the programme, for example through fake or duplicate accounts. We may change or end the programme, but rewards already earned will be honoured.</p>
      </>
    ),
  },
  {
    id: "messages",
    title: "Messages",
    content: (
      <LegalList
        items={[
          "Customers and artisans can message each other about a request or a booking. Messages must be about the job and respectful.",
          "A conversation becomes read-only when the request stops taking offers or the booking is closed.",
          "Our staff may read messages to settle a problem, review a report or keep the platform safe, and may remove messages that break these Terms.",
          "Be careful about sharing personal contact details in messages, and never use messages to arrange payment outside Handwork Expert.",
        ]}
      />
    ),
  },
  {
    id: "reviews",
    title: "Reviews",
    content: (
      <LegalList
        items={[
          "A customer can leave one review, with 1 to 5 stars and optional text, for each booking that has been released.",
          "Reviews can be edited for 14 days, or until the artisan replies. They can't be deleted.",
          "Artisans can reply to reviews of their work.",
          "Reviews must be honest and based on the actual job. Fake reviews, reviews for payment, and reviews written to threaten or pressure anyone are not allowed.",
          "We may hide reviews and replies that break these Terms.",
        ]}
      />
    ),
  },
  {
    id: "reports",
    title: "Reporting and moderation",
    content: (
      <>
        <p>
          You can report an account, request, offer, message, booking or review that you think breaks these Terms. Our staff review every
          report and may remove content, withdraw an offer, close a request, or suspend or deactivate an account. We tell the people involved
          the outcome. Please don&apos;t make false or abusive reports.
        </p>
        <p>
          For help with your account or a booking, use Help &amp; support in your dashboard. For a problem with a paid job, use Report a
          problem on the booking so the payment is held.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    content: (
      <>
        <p>You must not:</p>
        <LegalList
          items={[
            "break any Nigerian law or use the Services for fraud, scams or money laundering;",
            "create fake accounts, impersonate anyone, or share or sell your account;",
            "post false, misleading, defamatory, obscene, hateful or discriminatory content, or content you don't have the right to share;",
            "harass, threaten or abuse other users or our staff;",
            "offer, request or advertise illegal goods or services, or spam other users;",
            "take a job found on Handwork Expert off the platform to avoid our fees or protections;",
            "upload malware, try to access accounts or systems that aren't yours, or disrupt the Services;",
            "scrape, copy or collect data from the Services, or use bots or automated tools, without our written permission;",
            "copy, modify, reverse engineer or resell the Services.",
          ]}
        />
      </>
    ),
  },
  {
    id: "your-content",
    title: "Your content",
    content: (
      <p>
        You keep ownership of what you post, such as photos, videos, descriptions, offers, messages and reviews. You give us a
        non-exclusive, royalty-free licence to store, display and use it to operate and promote the Services (for example, showing an
        artisan&apos;s work photos on their profile). You confirm you have the right to post it. We may remove content at our discretion.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Our intellectual property",
    content: (
      <p>
        The Services, including our name, logo, design, software and text, belong to Handwork Expert or our licensors. We give you a
        limited, non-exclusive, non-transferable, revocable licence to use the Services, including installing the mobile app on your own
        devices, for their intended purpose. You may not use our brand without written permission.
      </p>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party services",
    content: (
      <p>
        Payments and payouts are processed by Paystack under its own terms. We also rely on hosting, storage and email providers, listed in
        our {privacyLink}. We are not responsible for outages or errors caused by third-party services, but we will help you resolve them
        where we can.
      </p>
    ),
  },
  {
    id: "suspension",
    title: "Suspension, deactivation and closing your account",
    content: (
      <>
        <p>
          We may suspend or deactivate your account, limit features or remove content if you break these Terms, if we suspect fraud or harm
          to others, or if the law requires it. We will tell you the reason by email unless the law or a safety concern prevents us.
          Deactivating an account does not cancel bookings or wallet money automatically; our staff will deal with them.
        </p>
        <p>
          You can delete your account in Profile &amp; settings once you have no open booking and, for artisans, no wallet balance or pending
          withdrawal. Deleting deactivates the account as described in our {privacyLink}. Sections of these Terms that by their nature should
          continue (such as payments owed, fees, liability and disputes) continue after your account is closed.
        </p>
      </>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    content: (
      <p>
        The Services are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We do not promise they will always be available or
        error-free. Verifying an artisan&apos;s identity does not guarantee the quality of their work, and we do not guarantee the accuracy
        of content posted by users, including requests, offers, profiles and reviews.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    content: (
      <>
        <p>
          To the extent the law allows, we are not liable for indirect or consequential loss, such as loss of income, profit or data, or for
          loss or damage caused by the work, conduct or property of a customer or artisan.
        </p>
        <p>
          Our total liability to you for any claim about a booking is limited to the amount paid through Handwork Expert for that booking, and
          for any other claim to the fees we earned from you in the 12 months before the claim. Nothing in these Terms limits liability that
          cannot be limited under Nigerian law.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnity",
    content: (
      <p>
        You agree to compensate Handwork Expert for claims, losses and reasonable costs arising from your breach of these Terms, your misuse
        of the Services, or, for artisans, the work you carry out.
      </p>
    ),
  },
  {
    id: "law-disputes",
    title: "Governing law and disputes",
    content: (
      <>
        <p>These Terms are governed by the laws of the Federal Republic of Nigeria.</p>
        <p>
          If you have a dispute with us, please contact us first and we will try to resolve it informally within 30 days. If it isn&apos;t
          resolved, it may be referred to mediation or arbitration in Lagos, or to the Nigerian courts.
        </p>
        <p>
          Disputes between a customer and an artisan about a job are first handled through Report a problem. That process does not stop either
          of you from using any other remedy the law gives you.
        </p>
      </>
    ),
  },
  {
    id: "communications",
    title: "Electronic communications",
    content: <p>You agree to receive emails and in-app notifications about your account, requests, offers, bookings, payments, reports and support tickets, and that notices we send electronically satisfy any requirement for written notice.</p>,
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these Terms as the Services change, and will change the &ldquo;Last updated&rdquo; date above. We will tell you of
        important changes by email or in the app before they take effect. If you keep using the Services after that, you accept the updated
        Terms. Changes do not affect bookings already agreed.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <p className="flex flex-col">
        <b>Handwork Expert (ATOD Technology)</b>
        <span>Email: {email}</span>
        <span>Phone: {SITE_CONTACT.phone}</span>
        <span>Address: {SITE_CONTACT.address}, {SITE_CONTACT.city}</span>
      </p>
    ),
  },
]

const TermsOfUse = () => (
  <LegalDocument
    title="Terms and Conditions"
    lastUpdated={LEGAL_LAST_UPDATED}
    intro={<p>Please read these terms carefully. They explain how Handwork Expert works, what we expect from customers and artisans, and how payments, refunds and disputes are handled.</p>}
    sections={SECTIONS}
  />
)

export default TermsOfUse
