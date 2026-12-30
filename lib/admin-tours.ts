import { navTarget, type TourStep } from "@/components/account/product-tour"
import { ROUTES } from "@/lib/routes"

/**
 * The admin console's walkthroughs: one tour of the whole console, and one per page.
 * Descriptions are HTML (driver.js shows them as markup); keep them to our own static text.
 * Ids must match `ADMIN_TOURS` in the API's `main/views/tours.py`.
 */

export const ADMIN_CONSOLE_TOUR_ID = "admin"

const HEADER = '[data-tour="header-actions"]'
const GUIDE = '[data-tour="admin-guide"]'
const PAGE_HEADER = '[data-tour="page-header"]'
const TABS = '[data-tour="tabs"]'
const SEARCH = '[data-tour="search"]'
const TABLE = '[data-tour="table"]'

const list = (items: string[]) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`
const p = (...paragraphs: string[]) => paragraphs.map((text) => `<p>${text}</p>`).join("")

const ADMIN_ONLY = "<strong>Admin only.</strong> Support staff can see everything here, but the buttons that move money are hidden for them."

export interface AdminPageTour {
  id: string
  /** The page it belongs to */
  path: string
  /** For the list of guides in Settings */
  title: string
  summary: string
  steps: (isAdmin: boolean) => TourStep[]
}

/** The whole console, for someone who has just been added as staff. Starts on its own on the Dashboard. */
export const adminConsoleTour = (isAdmin: boolean): TourStep[] => [
  {
    title: "Welcome to the HandWorkExpert admin console 👋",
    description: p(
      "This is where the team runs the marketplace: checking artisans, keeping customers' money safe, paying artisans, and settling problems.",
      "This tour takes about 3 minutes. Each page also has its own short guide that starts the first time you open it.",
    ),
  },
  {
    title: isAdmin ? "You're an Admin" : "You're on the Support team",
    description: isAdmin
      ? p(
          "Admins can do <strong>everything</strong> in the console, including:",
        ) + list([
          "Approving artisans' withdrawals (money goes to their bank through Paystack)",
          "Releasing advances",
          "Settling reported problems on bookings (refund the customer or pay the artisan)",
          "Adding staff and changing their roles, in Settings",
        ])
      : p(
          "Support staff can do <strong>everything except money decisions and managing staff</strong>. You can review artisans, moderate requests, answer support requests and settle reports.",
          "Payouts, advances and settling booking problems are visible to you, but an Admin has to press the button. If something needs one, ask an Admin.",
        ),
  },
  {
    title: "How money moves on HandWorkExpert",
    description:
      p("Knowing this makes every page make sense:") +
      list([
        "The customer <strong>pays HandWorkExpert</strong>, never the artisan directly. We hold the money.",
        "The artisan does the job and marks it done. The customer confirms it (or 48 hours pass with no problem reported).",
        "The job is <strong>released</strong>: the artisan's wallet gets the price minus our <strong>10% fee</strong> (minus any advance they already got).",
        "The artisan asks to <strong>withdraw</strong>; staff approve it on Payouts.",
        "If the customer <strong>reports a problem</strong>, the money stays held until staff refund the customer or pay the artisan.",
      ]),
  },
  {
    element: '[data-tour="stats"]',
    title: "The marketplace at a glance",
    description: list([
      "<strong>Revenue This Month</strong>: our 10% fee on jobs released this month, compared with last month.",
      "<strong>Held for Customers</strong>: money paid for jobs that aren't finished and confirmed yet. It isn't ours until the job is released.",
      "<strong>Customers</strong> and <strong>Approved Artisans</strong>, with how many are new or still waiting for review.",
      "<strong>Bookings This Month</strong>, how many are active, and how many have a problem reported.",
    ]),
  },
  {
    element: '[data-tour="queues"]',
    title: "What's waiting on you",
    description: p(
      "Start each day here. <strong>Artisans Awaiting Review</strong> and <strong>Withdrawals Awaiting Approval</strong> are people waiting on the team. Recent bookings and sign-ups show what's new.",
      "Each list's link opens the full page.",
    ),
  },
  {
    element: navTarget(ROUTES.artisans),
    title: "Artisans: approve before they can work",
    description: p(
      "New artisans upload an ID, their location, services and bank details. <strong>Customers can't find or book them until someone on the team approves them.</strong>",
      "Check their ID and details, then Approve, or Request Changes with a reason they'll see. You can also Revoke Approval later.",
    ),
  },
  {
    element: navTarget(ROUTES.payouts),
    title: "Payouts: artisans' withdrawals",
    description:
      p("Artisans withdraw from their wallet to their bank. Approving sends the money through Paystack; rejecting returns it to their wallet with your reason.") +
      (isAdmin ? "" : p(ADMIN_ONLY)),
  },
  {
    element: navTarget(ROUTES.advances),
    title: "Advances: money upfront for materials",
    description:
      p(
        "On a paid job, an artisan can ask for up to <strong>half</strong> of what the customer paid, e.g. to buy materials. The customer confirms it first, then it shows here as <strong>Ready to Release</strong>.",
        "The red number on the menu is how many are ready. Releasing sends it to their bank, or their wallet if their bank isn't verified.",
      ) + (isAdmin ? "" : p(ADMIN_ONLY)),
  },
  {
    element: navTarget(ROUTES.users),
    title: "User Management: every account",
    description: p(
      "Find any customer, artisan or staff account by name, email, phone or area. One person can be both a customer and an artisan on one account.",
      "Open an account to see their bookings and details, or <strong>Deactivate</strong> it (they can't sign in until it's reactivated).",
    ),
  },
  {
    element: navTarget(ROUTES.requests),
    title: "Requests and Offers",
    description: p(
      "Customers post a request (what they need, where, budget), and artisans send offers. Close a request or withdraw an offer that breaks our rules; the people involved are told why.",
      "The <strong>Not Listed</strong> tab shows services customers asked for that we don't list yet, so you can move them to a real service.",
    ),
  },
  {
    element: navTarget(ROUTES.bookings),
    title: "Bookings: every job, start to finish",
    description:
      p(
        "Follow each booking from request to payment to release. <strong>Problems Reported</strong> comes first: those customers are waiting for us.",
        "To settle a problem, speak to both sides, then refund the customer or pay the artisan. This can't be undone.",
      ) + (isAdmin ? "" : p("<strong>Settling problems is Admin only.</strong>")),
  },
  {
    element: navTarget(ROUTES.services),
    title: "Services",
    description: p(
      "The list of services artisans can offer and customers can ask for. Add new ones, edit them, or hide one so new artisans can't pick it (artisans who already offer it keep it).",
    ),
  },
  {
    element: navTarget(ROUTES.reportedContent),
    title: "Reported Content",
    description: p(
      "Accounts, requests, offers, messages, bookings and reviews that people flagged. Dismiss a report, or act on it and remove what was reported.",
      "Reporters are told the outcome, never who handled it. The red number is how many are open.",
    ),
  },
  {
    element: navTarget(ROUTES.reports),
    title: "Reports: how the business is doing",
    description: p(
      "Fees, job value, bookings, requests and sign-ups by month, compared with the period before. Switch to a table or download a CSV for a spreadsheet.",
    ),
  },
  {
    element: navTarget(ROUTES.support),
    title: "Support: help requests",
    description: p(
      "Customers and artisans ask for help from their dashboard. Replies reach them in the app and by email. Assign a request to yourself so two people don't answer the same one.",
      "Website contact-form messages don't come here; they go to the website's email inbox.",
    ),
  },
  {
    element: navTarget(ROUTES.notifications),
    title: "Notifications: one list of everything waiting",
    description: p(
      "Artisans to review, problems to settle, payouts to approve, advances to release, failed payouts, reports and support requests, all in one place, each with a link to the right page.",
    ),
  },
  {
    element: navTarget(ROUTES.settings),
    title: "Settings: your profile, password and team",
    description: p(
      "<strong>If an admin gave you a temporary password, change it here first</strong> (My Profile → Password).",
      isAdmin
        ? "Under Staff you can add team members and choose their role (Admin or Support). They get an email with a temporary password."
        : "Under Staff you can see who's on the team. Only Admins can add or change staff.",
    ),
  },
  {
    element: HEADER,
    title: "Your account and staying signed in",
    description: p(
      "Your menu has Settings, Back to Website and Sign Out.",
      "For safety, the console locks itself after a while without activity, and closing the browser signs you out. Your work is kept: just sign back in.",
    ),
  },
  {
    element: GUIDE,
    title: "Help is always here",
    description: p(
      "Open <strong>Guide</strong> to replay this tour or take the tour of the page you're on. All the guides are also listed in <strong>Settings → Guides</strong>.",
      "That's it. Welcome to the team! 🎉",
    ),
  },
]

const guideStep = (pageName: string): TourStep => ({
  element: GUIDE,
  title: "Replay this guide",
  description: p(`You can take this ${pageName} guide again any time from <strong>Guide</strong>, or from <strong>Settings → Guides</strong>.`),
})

export const ADMIN_PAGE_TOURS: AdminPageTour[] = [
  {
    id: "admin-dashboard",
    path: ROUTES.dashboard,
    title: "Dashboard",
    summary: "The numbers at the top and what's waiting on the team.",
    steps: () => [
      {
        element: PAGE_HEADER,
        title: "Your starting point",
        description: p("The Dashboard shows the marketplace at a glance and what's waiting on you. <strong>Review Artisans</strong> jumps straight to the artisans waiting for approval."),
      },
      {
        element: '[data-tour="stats"]',
        title: "The five numbers",
        description: list([
          "<strong>Revenue This Month</strong>: our 10% fee on released jobs.",
          "<strong>Held for Customers</strong>: paid jobs not yet confirmed. This money still belongs to the customer until the job is released.",
          "<strong>Customers</strong>, <strong>Approved Artisans</strong> (plus awaiting review and still onboarding), and <strong>Bookings This Month</strong> (plus active and problems reported).",
        ]),
      },
      {
        element: '[data-tour="queues"]',
        title: "Lists to work through",
        description: p("Artisans waiting for review and withdrawals waiting for approval come first; then the latest bookings and sign-ups. Use each list's link to open the full page."),
      },
      guideStep("Dashboard"),
    ],
  },
  {
    id: "admin-artisans",
    path: ROUTES.artisans,
    title: "Artisans",
    summary: "Approving new artisans, requesting changes, revoking approval.",
    steps: () => [
      {
        element: PAGE_HEADER,
        title: "Reviewing artisans",
        description: p("Artisans can't be found or booked until someone on the team approves them. This is the queue."),
      },
      {
        element: TABS,
        title: "Where each artisan is",
        description: list([
          "<strong>Awaiting Review</strong>: finished onboarding and waiting for you. Work through this tab.",
          "<strong>Approved</strong>: live; customers can find and book them.",
          "<strong>Changes Requested</strong>: you asked them to fix something; they come back here once they do.",
          "<strong>Still Onboarding</strong>: haven't finished uploading their details. You can't approve them yet.",
        ]),
      },
      {
        element: TABLE,
        title: "Open an artisan to review them",
        description:
          p("Click <strong>Review</strong> on a row. Check:") +
          list([
            "<strong>Identity</strong>: the NIN and uploaded ID match their name and photo.",
            "<strong>Work Profile</strong>: their services and prices make sense.",
            "<strong>Account</strong>: the bank account name matches their name (otherwise payouts will fail).",
          ]) +
          p("Then <strong>Approve</strong>, or <strong>Request Changes</strong> with a reason they'll see. For an approved artisan the button becomes <strong>Revoke Approval</strong>, which stops only their artisan side; a customer side keeps working."),
      },
      guideStep("Artisans"),
    ],
  },
  {
    id: "admin-payouts",
    path: ROUTES.payouts,
    title: "Payouts",
    summary: "Approving or rejecting artisans' withdrawals.",
    steps: (isAdmin) => [
      {
        element: PAGE_HEADER,
        title: "Paying artisans",
        description: p("When an artisan withdraws from their wallet, the request lands here. Approving sends the money to their bank through Paystack.") + (isAdmin ? "" : p(ADMIN_ONLY)),
      },
      {
        element: TABS,
        title: "Withdrawal stages",
        description: list([
          "<strong>Waiting for Approval</strong>: needs an Admin to decide.",
          "<strong>Sending</strong>: approved and on its way through Paystack. <strong>Check with Paystack</strong> asks Paystack for the latest status.",
          "<strong>Sent</strong>: the money reached their bank.",
          "<strong>Failed or Rejected</strong>: rejected by us, or refused by Paystack. Either way the money went back to their wallet.",
        ]),
      },
      {
        element: TABLE,
        title: isAdmin ? "Approve or reject" : "Reading a withdrawal",
        description: isAdmin
          ? p(
              "Check the amount and that the bank account belongs to the artisan. <strong>Approve</strong> sends it right away and can't be undone.",
              "<strong>Reject</strong> returns the money to their wallet; pick or write a reason (e.g. the account name doesn't match their ID). They see it in the app.",
              "An artisan can only have one withdrawal open at a time.",
            )
          : p("Each row shows the artisan, amount, bank account, when they asked and the status. Admins approve or reject; if one is urgent, tell an Admin."),
      },
      guideStep("Payouts"),
    ],
  },
  {
    id: "admin-advances",
    path: ROUTES.advances,
    title: "Advances",
    summary: "Releasing money upfront that customers have confirmed.",
    steps: (isAdmin) => [
      {
        element: PAGE_HEADER,
        title: "Advances on paid jobs",
        description:
          p(
            "Once a job is paid, the artisan can ask for part of the money early (e.g. for materials): at most <strong>half</strong> of what the customer paid, one request at a time. The customer confirms it's genuine, then an Admin releases it.",
            "Whatever is released comes off what the artisan gets when the job is released.",
          ) + (isAdmin ? "" : p(ADMIN_ONLY)),
      },
      {
        element: TABS,
        title: "Advance stages",
        description: list([
          "<strong>Ready to Release</strong>: the customer confirmed it; waiting for an Admin. This is the red number in the menu.",
          "<strong>With the Customer</strong>: waiting for the customer to confirm or decline. Nothing to do yet.",
          "<strong>Released</strong>: paid out.",
          "<strong>Declined or Cancelled</strong>: the customer declined, the artisan cancelled, an Admin rejected it, or the job moved on.",
        ]),
      },
      {
        element: TABLE,
        title: isAdmin ? "Release or reject" : "Reading an advance",
        description: isAdmin
          ? p(
              "Read the reason they gave and check the amount fits the job. <strong>Release</strong> sends it to their bank when it's verified (and no withdrawal is open), otherwise to their wallet.",
              "<strong>Reject</strong> pays nothing; the artisan gets your reason, and the customer is told their payment stays with us.",
            )
          : p("Each row shows the job, the artisan, the amount and their reason. Only Admins can release or reject."),
      },
      guideStep("Advances"),
    ],
  },
  {
    id: "admin-users",
    path: ROUTES.users,
    title: "User Management",
    summary: "Finding accounts, deactivating and reactivating them.",
    steps: () => [
      {
        element: PAGE_HEADER,
        title: "Every account in one place",
        description: p("Look anyone up, see their activity, and deactivate an account if you need to."),
      },
      {
        element: TABS,
        title: "Account types",
        description: list([
          "<strong>All</strong>, <strong>Customers</strong> and <strong>Artisans</strong>.",
          "<strong>Customer and Artisan</strong>: one account with both sides. They switch sides from their account menu.",
          "<strong>Staff</strong>: the team. Staff are managed in Settings → Staff, not here.",
          "<strong>Deactivated</strong>: accounts that can't sign in.",
        ]),
      },
      {
        element: SEARCH,
        title: "Referral code and search",
        description: p(
          "Pick a marketer's <strong>Referral Code</strong> to see only the people they signed up. Use the All tab for their total: someone with both sides is counted once there.",
          "To search the tab you're on, type a name, email, phone number, area or code.",
        ),
      },
      {
        element: TABLE,
        title: "Open an account",
        description: p(
          "See when they joined and last signed in, their bookings, contact details and, for artisans, their review status and wallet.",
          "<strong>Deactivate Account</strong> stops both their sides from signing in (e.g. for fraud). <strong>Reactivate Account</strong> undoes it.",
        ),
      },
      guideStep("User Management"),
    ],
  },
  {
    id: "admin-requests",
    path: ROUTES.requests,
    title: "Requests and Offers",
    summary: "Moderating requests and offers, and services we don't list.",
    steps: () => [
      {
        element: PAGE_HEADER,
        title: "Requests and offers",
        description: p("Customers post what they need; artisans who offer that service send offers. Once a customer accepts an offer it becomes a booking, and the Bookings page takes over."),
      },
      {
        element: TABS,
        title: "Request stages",
        description: list([
          "<strong>Taking Offers</strong>: live; artisans can still send offers.",
          "<strong>Offer Accepted</strong>: the customer picked an offer and it became a booking.",
          "<strong>Closed</strong>: closed by the customer, by staff, or expired.",
          "<strong>Drafts</strong>: started but not posted.",
          "<strong>Not Listed</strong>: customers asked for a service we don't list. A box shows each name they typed and how many asked for it.",
        ]),
      },
      {
        element: SEARCH,
        title: "Search",
        description: p("Search by reference, title, customer or area."),
      },
      {
        element: TABLE,
        title: "Open a request",
        description:
          p("You'll see what they need, where and when, the customer, and every offer. From there:") +
          list([
            "<strong>Withdraw Offer</strong>: remove an offer that breaks our rules (e.g. asking to be paid off the platform).",
            "<strong>Close This Request</strong>: stop a request that breaks our rules. The customer is told why.",
            "<strong>Move to a listed service</strong> (Not Listed requests): pick or create a service, optionally for every open request with the same name. Matching artisans are told.",
          ]),
      },
      guideStep("Requests and Offers"),
    ],
  },
  {
    id: "admin-bookings",
    path: ROUTES.bookings,
    title: "Bookings",
    summary: "Following jobs and settling problems customers report.",
    steps: (isAdmin) => [
      {
        element: PAGE_HEADER,
        title: "Every booking",
        description: p("A booking is a job agreed between a customer and an artisan, whether booked directly or from an accepted offer."),
      },
      {
        element: TABS,
        title: "Booking stages",
        description: list([
          "<strong>Problems Reported</strong>: the customer reported a problem; the money is held until we settle it. Check here first.",
          "<strong>Requested</strong>: waiting for the artisan to accept with a price, or decline.",
          "<strong>Awaiting Payment</strong>: accepted; the customer still has to pay.",
          "<strong>Paid and In Progress</strong>: paid, and we're holding the money while the job is done.",
          "<strong>Done</strong>: finished and released (or refunded).",
          "<strong>Declined or Cancelled</strong>.",
        ]),
      },
      {
        element: TABLE,
        title: "Open a booking",
        description:
          p("See what the customer asked for, the money (price, our fee, any advances), when and where, both people, the timeline and their chat.") +
          (isAdmin
            ? p(
                "On a reported problem, use <strong>Settle</strong>: <strong>Refund the Customer</strong> or <strong>Pay the Artisan</strong>, with a note both sides receive. Speak to both first; it can't be undone.",
                "If an advance was released, you can also take it back from the artisan's wallet so the customer gets a full refund (only if it's still in their wallet).",
              )
            : p("<strong>Settling problems is Admin only.</strong> You can read the chat and details to help an Admin decide.")),
      },
      guideStep("Bookings"),
    ],
  },
  {
    id: "admin-services",
    path: ROUTES.services,
    title: "Services",
    summary: "Adding, editing, hiding and deleting services.",
    steps: () => [
      {
        element: PAGE_HEADER,
        title: "The service list",
        description: p("These are the services artisans can offer and customers can ask for, grouped in categories. <strong>Add a Service</strong> creates a new one."),
      },
      {
        element: SEARCH,
        title: "Find a service",
        description: p("Search by name or description, and narrow it to one category."),
      },
      {
        element: TABLE,
        title: "Edit, hide or delete",
        description: list([
          "<strong>Edit</strong>: change the name, category or description.",
          "<strong>Hide</strong> / <strong>Show</strong>: a hidden service stays with artisans who already offer it, but new artisans can't choose it and it leaves the category lists.",
          "<strong>Delete</strong>: removes it for good. It only appears for a service no artisan offers and nobody has booked; anything in use can only be hidden.",
        ]),
      },
      guideStep("Services"),
    ],
  },
  {
    id: "admin-reported-content",
    path: ROUTES.reportedContent,
    title: "Reported Content",
    summary: "Dismissing reports, or acting on them and removing content.",
    steps: () => [
      {
        element: PAGE_HEADER,
        title: "Things people reported",
        description: p("Customers and artisans can report an account, request, offer, message, booking or review. Reporters are told the outcome, never who handled it."),
      },
      {
        element: TABS,
        title: "Report status",
        description: list([
          "<strong>Open</strong>: waiting for someone on the team. The red number in the menu.",
          "<strong>Action Taken</strong>: we acted on it.",
          "<strong>Dismissed</strong>: we found nothing wrong.",
        ]),
      },
      {
        element: '[data-tour="type-filter"]',
        title: "What was reported",
        description: p("Show only one kind: accounts, requests, offers, messages, bookings or reviews."),
      },
      {
        element: TABLE,
        title: "Open a report and settle it",
        description:
          p("See what the reporter said, the content itself, and both people, including how many reports the reported person has had before. Then <strong>Settle This Report</strong>:") +
          list([
            "<strong>Dismiss Report</strong> if nothing broke our rules.",
            "<strong>Settle Report</strong> if it did, optionally removing the message, review or other content. Your note goes to the person whose content is removed.",
            "To stop a person entirely, deactivate them in User Management.",
          ]),
      },
      guideStep("Reported Content"),
    ],
  },
  {
    id: "admin-reports",
    path: ROUTES.reports,
    title: "Reports",
    summary: "Fees, bookings, requests and sign-ups over time.",
    steps: () => [
      {
        element: PAGE_HEADER,
        title: "How the marketplace is doing",
        description: p("Months are Lagos months. Money counts a job once the artisan is paid, so the numbers don't jump around."),
      },
      {
        element: TABS,
        title: "Choose a period",
        description: p("Every number is compared with the same length of time just before it."),
      },
      {
        element: '[data-tour="report-actions"]',
        title: "Table and CSV",
        description: p("<strong>Show as Table</strong> swaps the charts for month-by-month numbers. <strong>Download CSV</strong> saves them for a spreadsheet."),
      },
      {
        element: '[data-tour="headlines"]',
        title: "The headline numbers",
        description: p("Our fees, job value released, bookings, completed jobs and more, each with the change on the period before. Further down: the journey from request to finished job, top categories and top artisans."),
      },
      guideStep("Reports"),
    ],
  },
  {
    id: "admin-support",
    path: ROUTES.support,
    title: "Support",
    summary: "Answering help requests from customers and artisans.",
    steps: () => [
      {
        element: PAGE_HEADER,
        title: "Help requests",
        description: p("Customers and artisans send these from Help & Support in their dashboard. Your replies reach them in the app and by email."),
      },
      {
        element: TABS,
        title: "Whose turn it is",
        description: list([
          "<strong>Waiting on Us</strong>: new or answered by them; someone needs to reply.",
          "<strong>Assigned to Me</strong>: the ones you've taken.",
          "<strong>Waiting on Them</strong>: we replied and are waiting for their answer.",
          "<strong>Resolved</strong>: done. If they write again it comes back to Waiting on Us.",
        ]),
      },
      {
        element: SEARCH,
        title: "Search",
        description: p("Search by reference, subject, name or email."),
      },
      {
        element: TABLE,
        title: "Open a request and reply",
        description: list([
          "Set <strong>Assigned To</strong> to yourself first, so nobody else answers it too.",
          "<strong>Mark High Priority</strong> for anything urgent (it gets a red flag).",
          "<strong>Send Reply</strong> keeps it open while you wait for them; <strong>Send and Resolve</strong> closes it.",
          "<strong>Resolve Without Replying</strong> for duplicates or anything already handled.",
        ]),
      },
      guideStep("Support"),
    ],
  },
  {
    id: "admin-notifications",
    path: ROUTES.notifications,
    title: "Notifications",
    summary: "Everything waiting on staff, across the console.",
    steps: () => [
      {
        element: PAGE_HEADER,
        title: "One list for the whole team",
        description: p("Instead of checking each page, look here. It includes artisans to review, problems to settle, payouts to approve, advances to release, failed payouts, reports and support requests."),
      },
      {
        element: '[data-tour="waiting"]',
        title: "Counts by kind",
        description: p("How many of each kind are waiting right now. They disappear as the team deals with them."),
      },
      {
        element: TABS,
        title: "Needs Action or everything",
        description: p("<strong>Needs Action</strong> shows only what still needs someone. The other tab shows everything that happened recently, including what's already settled."),
      },
      {
        element: TABLE,
        title: "Open takes you there",
        description: p("Each item's <strong>Open</strong> button goes to the right page. New items have a dot; <strong>Mark All as Seen</strong> clears the dots (only for you; it doesn't settle anything)."),
      },
      guideStep("Notifications"),
    ],
  },
  {
    id: "admin-settings",
    path: ROUTES.settings,
    title: "Settings",
    summary: "Your profile and password, the team, and these guides.",
    steps: (isAdmin) => [
      {
        element: PAGE_HEADER,
        title: "Settings",
        description: p("Your own details and password, the staff and marketer lists, and every guide in the console."),
      },
      {
        element: TABS,
        title: "Four tabs",
        description: list([
          "<strong>My Profile</strong>: your name, phone and photo (other staff see your name on what you settle) and your <strong>password</strong>. If you were given a temporary password, change it now.",
          isAdmin
            ? "<strong>Staff</strong>: add team members with <strong>Add Staff</strong> (they're emailed a temporary password), change roles between Admin and Support, or deactivate someone who left."
            : "<strong>Staff</strong>: who's on the team. Only Admins can add or change staff.",
          isAdmin
            ? "<strong>Marketers</strong>: add the people who sign up users in the field. Each gets a 6-digit referral code; <strong>View Signups</strong> lists who joined with it."
            : "<strong>Marketers</strong>: the people who sign up users in the field and their codes. <strong>View Signups</strong> lists who joined with each. Only Admins can add or change them.",
          "<strong>Guides</strong>: replay the console tour or any page's guide.",
        ]),
      },
      guideStep("Settings"),
    ],
  },
]

export const adminPageTourFor = (pathname: string) => ADMIN_PAGE_TOURS.find(({ path }) => pathname === path || pathname.startsWith(`${path}/`))

export const ADMIN_TOUR_IDS = [ADMIN_CONSOLE_TOUR_ID, ...ADMIN_PAGE_TOURS.map(({ id }) => id)]
