import { Metadata } from "next"
import CustomerRequests from "@/modules/customer-dashboard/requests"

export const metadata: Metadata = {
  title: "Requests",
}

const CustomerRequestsPage = () => <CustomerRequests />

export default CustomerRequestsPage
