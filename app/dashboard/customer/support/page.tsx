import { Metadata } from "next"
import SupportPage from "@/components/account/support/support-page"

export const metadata: Metadata = {
  title: "Help & Support",
}

const HelpPage = () => <SupportPage role="customer" />

export default HelpPage
