"use client"

import { useState } from "react"
import Link from "next/link"
import { Briefcase, CircleDollarSign, CreditCard, RotateCcw, ShieldCheck } from "lucide-react"
import { cn } from "cn"
import BookingDetailsSheet from "@/components/account/bookings/booking-details-sheet"
import EmptyState from "@/components/account/empty-state"
import PageHeader from "@/components/account/page-header"
import QueryContent from "@/components/account/query-content"
import SectionCard from "@/components/account/section-card"
import StatCard from "@/components/account/stat-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useMyBookings } from "@/hooks/account/use-dashboard"
import { useServiceVisuals, type ServiceVisual } from "@/hooks/account/use-service-visuals"
import { bookingPayments, bookingTitle, PAYMENT_STATES, summarizePayments, type BookingPayment } from "@/lib/bookings"
import { formatActivityDate, formatNairaAmount } from "@/lib/format"
import { ACCOUNT_ROUTES } from "@/lib/routes"
import { SEMANTIC_TONES } from "@/lib/tones"
import { softButton } from "./requests"

const PaymentStatus = ({ payment }: { payment: BookingPayment }) => {
  const { label, tone } = PAYMENT_STATES[payment.state]
  const { chip, dot } = SEMANTIC_TONES[tone]
  return (
    <Badge className={cn("h-5 gap-1.5 px-2 text-[11px]", chip)}>
      <span className={cn("size-1.5 rounded-full", dot)} />
      {label}
    </Badge>
  )
}

/** The service with its category icon and what's happening to the money */
const PaymentService = ({ payment, visual }: { payment: BookingPayment, visual?: ServiceVisual }) => {
  const { booking, state } = payment
  const Icon = visual?.icon ?? Briefcase
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#ECEEF5] text-secondary-blue">
        <Icon className="size-4" />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-sm font-medium text-hw-grey-900">{bookingTitle(booking)}</span>
        <span className="text-xs leading-snug whitespace-normal text-hw-grey-500">
          {state === "refunded" && booking.resolved_at ? `Refunded ${formatActivityDate(booking.resolved_at)}. ` : ""}
          {PAYMENT_STATES[state].hint}
        </span>
      </div>
    </div>
  )
}

const amountClass = (payment: BookingPayment) =>
  cn("font-semibold tabular-nums", payment.state === "refunded" ? "text-hw-grey-500 line-through" : "text-hw-grey-900")

/** A table on wide screens; stacked rows on phones */
const PaymentHistory = ({ payments, onOpen }: { payments: BookingPayment[], onOpen: (id: number) => void }) => {
  const visuals = useServiceVisuals()
  const details = (payment: BookingPayment) => (
    <Button variant="secondary" size="sm" className={softButton} onClick={() => onOpen(payment.booking.id)}>
      Details
    </Button>
  )

  return (
    <>
      <Table className="hidden md:table">
        <TableHeader className="[&_tr]:border-0">
          <TableRow className="bg-[#F6F6F8] hover:bg-[#F6F6F8]">
            <TableHead className="rounded-l-lg px-3">Service</TableHead>
            <TableHead>Artisan</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="rounded-r-lg text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.map((payment) => (
            <TableRow key={payment.booking.id} className="hover:bg-transparent">
              <TableCell className="max-w-80 px-3 py-4">
                <PaymentService payment={payment} visual={visuals.get(payment.booking.services[0])} />
              </TableCell>
              <TableCell className="text-hw-grey-900">{payment.booking.artisan}</TableCell>
              <TableCell className="text-hw-grey-500">
                <time dateTime={payment.paidAt}>{formatActivityDate(payment.paidAt)}</time>
              </TableCell>
              <TableCell className={amountClass(payment)}>{formatNairaAmount(payment.amount)}</TableCell>
              <TableCell>
                <PaymentStatus payment={payment} />
              </TableCell>
              <TableCell className="text-center">{details(payment)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <ul className="flex flex-col divide-y divide-black/10 md:hidden">
        {payments.map((payment) => (
          <li key={payment.booking.id} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0">
            <PaymentService payment={payment} visual={visuals.get(payment.booking.services[0])} />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-hw-grey-500">
              <span>{payment.booking.artisan}</span>
              <time dateTime={payment.paidAt}>{formatActivityDate(payment.paidAt)}</time>
              <PaymentStatus payment={payment} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className={amountClass(payment)}>{formatNairaAmount(payment.amount)}</span>
              {details(payment)}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

/** What the customer has paid, for which job, and any refund */
const CustomerPayments = () => {
  const { data = [], isPending, isError, refetch } = useMyBookings()
  const [openId, setOpenId] = useState<number | null>(null)
  const payments = bookingPayments(data)
  const totals = summarizePayments(payments)
  const open = data.find(({ id }) => id === openId) ?? null

  return (
    <>
      <PageHeader title="Payments" description="What you've paid, what we're holding for you, and any refunds." />

      <div className="grid gap-3 sm:gap-5 lg:grid-cols-3">
        <StatCard layout="side" label="Total paid" value={formatNairaAmount(totals.paid)} hint="Not counting refunds" icon={CircleDollarSign} tone="brand" loading={isPending} />
        <StatCard layout="side" label="Awaiting release" value={formatNairaAmount(totals.held)} hint="Until you confirm the job" icon={ShieldCheck} tone="info" loading={isPending} />
        <StatCard layout="side" label="Refunded" value={formatNairaAmount(totals.refunded)} hint="Back to your account" icon={RotateCcw} tone="neutral" loading={isPending} />
      </div>

      <SectionCard title="Payment history" className="rounded-xl! ring-black/10!" titleClassName="text-xl! text-secondary-blue!">
        <QueryContent
          isPending={isPending}
          isError={isError}
          onRetry={refetch}
          isEmpty={!payments.length}
          empty={
            <EmptyState
              icon={CreditCard}
              title="No payments yet"
              description="You pay once an artisan accepts your request."
              action={
                <Button render={<Link href={ACCOUNT_ROUTES.customerBookings} />} nativeButton={false} variant="outline">
                  My bookings
                </Button>
              }
            />
          }
        >
          <PaymentHistory payments={payments} onOpen={setOpenId} />
        </QueryContent>
      </SectionCard>

      <BookingDetailsSheet booking={open} viewer="customer" onOpenChange={(next) => !next && setOpenId(null)} />
    </>
  )
}

export default CustomerPayments
