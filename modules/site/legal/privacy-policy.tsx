import Link from "next/link"
import { LegalDocument, LegalList, LegalSubsection, type LegalSection } from "@/components/site/legal/legal-document"
import { SITE_CONTACT } from "@/lib/site-contact"
import { LEGAL_LAST_UPDATED } from "./constants"

const email = (
  <a href={`mailto:${SITE_CONTACT.email}`} className="font-semibold text-hw-secondary">
    {SITE_CONTACT.email}
  </a>
)

const SECTIONS: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    content: (
      <>
        <p>
          Handwork Expert is a marketplace that connects customers in Nigeria with verified artisans and service providers. It is a product
          of ATOD Technology (&ldquo;Handwork Expert&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). We are the data controller for the
          personal data described in this policy.
        </p>
        <p>
          This policy covers our website, the customer and artisan dashboards, our mobile app and any related services (together, the
          &ldquo;Services&rdquo;). It explains what we collect, why, who can see it, and the rights you have under the Nigeria Data
          Protection Act 2023 (&ldquo;NDPA&rdquo;) and the regulations of the Nigeria Data Protection Commission (&ldquo;NDPC&rdquo;).
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p>We collect the information you give us, information created as you use the Services, and a small amount of technical information.</p>
        <LegalSubsection title="Everyone with an account">
          <LegalList
            items={[
              "First name, last name, email address, phone number and password (we store only a secure hash of your password, never the password itself).",
              "Whether you signed up as a customer or an artisan, and any referral code you signed up with.",
              "Optional details you add in Profile & settings, such as a profile photo, state, city and address.",
            ]}
          />
        </LegalSubsection>
        <LegalSubsection title="Artisans (service providers)">
          <LegalList
            items={[
              "Identity verification: your National Identification Number (NIN), the type of ID document and a photo of it.",
              "Where you work: state, city and address. The mobile app may also record your device location when you sign up.",
              "Your services, experience description, lowest and highest charges, working days and up to three work photos.",
              "Bank details for payouts: bank name, account number and account name.",
              "Your wallet balance, earnings, advances, withdrawals and their payout records.",
              "Our review of your account: approval status, the date and the reason if we ask for changes.",
            ]}
          />
        </LegalSubsection>
        <LegalSubsection title="Requests, offers and bookings">
          <LegalList
            items={[
              "Requests you post: the service, description, category details, photos and videos, location and address, budget, deadline and urgency, and whether the request is public or sent privately to one artisan.",
              "Offers artisans send: price, completion time, what is included, extra charges, warranty and any earlier versions of the offer.",
              "Bookings: the services, date and time, address, agreed price, status history, and any problem reported.",
            ]}
          />
        </LegalSubsection>
        <LegalSubsection title="Payments">
          <LegalList
            items={[
              "Amounts paid, refunded and paid out, payment references, referral discounts and fees.",
              "Card and bank payments are processed by Paystack. We do not see or store your full card number or card security code.",
            ]}
          />
        </LegalSubsection>
        <LegalSubsection title="Messages and other things you send us">
          <LegalList
            items={[
              "Messages between customers and artisans, about a request or a booking.",
              "Reviews, star ratings and artisan replies.",
              "Reports you make about an account, request, offer, message, booking or review, and the outcome.",
              "Help & support tickets and our replies, including any booking you attach.",
              "Messages sent through our website contact form (name, email, phone and message) and newsletter sign-ups (email).",
            ]}
          />
        </LegalSubsection>
        <LegalSubsection title="Technical information">
          <LegalList
            items={[
              "Cookies that keep you signed in (see Cookies below).",
              "Basic server and security logs kept by us and our hosting providers, which may include your IP address, browser type and the time of a request.",
            ]}
          />
        </LegalSubsection>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information and our legal basis",
    content: (
      <>
        <p>Under the NDPA we must have a lawful basis for each use. We use your information:</p>
        <LegalList
          items={[
            <><b>To provide the Services (performance of a contract):</b> creating your account, posting and matching requests, sending offers, making bookings, taking payment, holding it until the job is confirmed, paying artisans, handling advances, refunds and withdrawals, and running Refer &amp; earn.</>,
            <><b>To keep the marketplace safe (legitimate interests):</b> verifying artisans&apos; identity before customers can find them, reviewing reports, removing content that breaks our rules, settling problems with a job, preventing fraud and keeping the platform secure.</>,
            <><b>To communicate with you (contract and legitimate interests):</b> in-app notifications and emails about your account, requests, offers, bookings, payments, advances, reviews, reports and support tickets.</>,
            <><b>To improve the Services (legitimate interests):</b> working out totals such as the number of bookings or requests for a service we don&apos;t list yet, so we can add it.</>,
            <><b>To meet legal obligations:</b> keeping financial records and responding to lawful requests from authorities.</>,
            <><b>With your consent:</b> sending our newsletter. You can unsubscribe at any time.</>,
          ]}
        />
        <p>We do not sell your personal data, and we do not use it for third-party advertising.</p>
      </>
    ),
  },
  {
    id: "what-others-see",
    title: "What other users can see",
    content: (
      <>
        <LegalList
          items={[
            <><b>Approved artisans&apos; public profiles</b> show their name, photo, services, prices, work photos, working days, rating and reviews, and an approximate location (rounded to about 1 km). They do not show the artisan&apos;s email, phone number, NIN, ID document, bank details or exact address.</>,
            <><b>Before an offer is accepted,</b> artisans who can see a request see the customer&apos;s first name, the request details, its state and city, and any photos not marked private. They do not see the customer&apos;s surname, address or private photos.</>,
            <><b>Once a booking exists,</b> the customer and the artisan can see the details needed to do the job, such as each other&apos;s name, phone number and the job address.</>,
            <><b>Reviews</b> show the reviewer as their first name and last initial (for example, &ldquo;Ada O.&rdquo;).</>,
            <><b>Refer &amp; earn</b> shows the person who invited you your first name and last initial, and whether your first job is done.</>,
            <><b>Messages</b> are seen by the people in the conversation. Anything you choose to type into a message, including contact details, is visible to the other person.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "staff-access",
    title: "Access by our staff",
    content: (
      <p>
        Authorised Handwork Expert staff can see account, request, booking, payment and message information when they need it to verify
        artisans, answer support tickets, review reports, settle a problem with a job, approve advances and withdrawals, or prevent fraud.
        Staff access is limited by role, and ID documents can only be opened through links that expire after 15 minutes.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Service providers we share data with",
    content: (
      <>
        <p>We use trusted providers to run the Services. They process data only on our instructions:</p>
        <LegalList
          items={[
            <><b>Paystack</b>: card and bank payments, refunds, the list of Nigerian banks and payouts to artisans&apos; bank accounts.</>,
            <><b>DigitalOcean (Spaces)</b>: storing photos, videos and ID documents.</>,
            <><b>Railway</b>: hosting our servers and database.</>,
            <><b>Vercel</b>: hosting our website and dashboards.</>,
            <><b>Resend</b>: sending our emails.</>,
          ]}
        />
        <p>
          We may also share information if the law requires it, to protect the rights, property or safety of our users or the public, or as
          part of a merger, acquisition or sale of our business, in which case this policy will continue to apply.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "Transfers outside Nigeria",
    content: (
      <p>
        Some of our providers store or process data outside Nigeria. When this happens we rely on the safeguards allowed by the NDPA, such
        as contractual protections, and we only use providers that keep the data secure.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    content: (
      <>
        <p>
          We use only the cookies needed to keep you signed in and send you to the right dashboard: your sign-in tokens, whether you are a
          customer or an artisan, whether you have finished artisan onboarding, and your first name for the page header. They last up to 7
          days and are removed when you sign out.
        </p>
        <p>We do not use advertising or third-party analytics cookies. Payment pop-ups are provided by Paystack, which may set its own cookies.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep your information",
    content: (
      <>
        <p>We keep your information while your account is open and for as long as we need it for the purposes above. In particular:</p>
        <LegalList
          items={[
            "When you delete your account, we deactivate it: your profile disappears from the Services, but we keep your email address and phone number so they can't be used to sign up again, and so we can deal with any later problem or dispute.",
            "Booking, payment, wallet, advance and withdrawal records are kept for as long as Nigerian tax and financial law requires.",
            "Messages, reviews, reports and support tickets linked to a booking are kept with that booking's records.",
            "Replaced or removed work photos are deleted from storage.",
          ]}
        />
        <p>If you want us to erase information we no longer need, contact us (see Your rights).</p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect your information",
    content: (
      <LegalList
        items={[
          "All connections to the Services are encrypted (HTTPS).",
          "Passwords are stored only as secure hashes.",
          "ID documents and request photos and videos are stored privately and are only shown through links that expire after 15 minutes.",
          "Each account can only see and change its own data, and staff access depends on their role.",
          "Payment card details are handled by Paystack, not by us.",
        ]}
      />
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <>
        <p>Under the NDPA you have the right to:</p>
        <LegalList
          items={[
            "be told how your data is used (this policy);",
            "get a copy of the personal data we hold about you;",
            "have inaccurate data corrected (you can change your name, photo, phone number and location yourself in Profile & settings);",
            "have your data erased where we no longer have a reason to keep it (you can delete your account in Profile & settings, once you have no open booking, wallet money or pending withdrawal);",
            "object to or restrict some uses, and ask for your data in a portable format;",
            "withdraw consent at any time where we rely on it, such as the newsletter;",
            "complain to the Nigeria Data Protection Commission.",
          ]}
        />
        <p>
          To use any of these rights, email {email}. We may need to confirm your identity first, and we will respond within the time the
          law allows.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    content: <p>The Services are only for people aged 18 or over. We do not knowingly collect data from anyone under 18; if we learn that we have, we will delete it.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We will update this policy when the Services or the law change, and change the &ldquo;Last updated&rdquo; date above. If a change
        materially affects how we use your data, we will tell you by email or in the app. Please also read our{" "}
        <Link href="/terms" className="font-semibold text-hw-secondary">Terms and Conditions</Link>.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <>
        <p>For questions about this policy or your data:</p>
        <p className="flex flex-col">
          <b>Handwork Expert (ATOD Technology)</b>
          <span>Email: {email}</span>
          <span>Phone: {SITE_CONTACT.phone}</span>
          <span>Address: {SITE_CONTACT.address}, {SITE_CONTACT.city}</span>
        </p>
      </>
    ),
  },
]

const PolicyContent = () => (
  <LegalDocument
    title="Privacy Policy"
    lastUpdated={LEGAL_LAST_UPDATED}
    intro={<p>Your privacy matters to us. This policy explains, in plain language, what information Handwork Expert collects and how we use and protect it.</p>}
    sections={SECTIONS}
  />
)

export default PolicyContent
