import { Metadata } from "next"
import CustomerBookings from "@/modules/customer-dashboard/bookings"

export const metadata: Metadata = {
  title: "Bookings",
}

const CustomerBookingsPage = () => <CustomerBookings />

export default CustomerBookingsPage
