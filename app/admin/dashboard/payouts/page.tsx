import { Metadata } from "next"
import PayoutsIndex from "@/modules/payouts"

export const metadata: Metadata = {
  title: "Payouts - HandWorkExpert",
}

const PayoutsPage = () => <PayoutsIndex />

export default PayoutsPage
