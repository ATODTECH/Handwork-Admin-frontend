"use client"

import Link from "next/link"
import { MessageSquareText, Phone, Wallet } from "lucide-react"
import { cn } from "cn"
import ReportButton from "@/components/account/reports/report-dialog"
import BookingReview from "@/components/account/reviews/booking-review"
import { DetailSheet } from "@/components/shared/detail-sheet"
import { DetailRow, DetailSection } from "@/components/shared/details-part"
import { Button } from "@/components/ui/button"
import { artisanEarnings, bookingMeta, bookingPrice, bookingTitle, customerPays, jobMeta, priceAboveBudget, referralDiscount } from "@/lib/bookings"
import { formatActivityDate, formatNairaAmount, formatSchedule } from "@/lib/format"
import { bookingChatKey, messagesRoute } from "@/lib/routes"
import type { Booking } from "@/types/account/dashboard"
import AdvanceSection from "./advance-section"
import BookingActions from "./booking-actions"
import BookingProgress from "./booking-progress"
import BookingStatusBadge, { type BookingViewer } from "./booking-status-badge"
import JobActions, { JobRequest } from "./job-actions"

interface BookingDetailsSheetProps {
  booking: Booking | null
  viewer: BookingViewer
  onOpenChange: (open: boolean) => void
}

/** A note from one side or from our team (why it was cancelled, the problem reported, how we settled it) */
const Note = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <DetailSection title={title}>
    <p className="text-[13px] leading-relaxed whitespace-pre-line text-[#626773]">{children}</p>
  </DetailSection>
)

/** A labelled amount in the price box */
const PriceFigure = ({ label, value, className }: { label: string, value: string, className?: string }) => (
  <div className={cn("flex flex-col gap-1", className)}>
    <span className="text-xs text-hw-grey-500">{label}</span>
    <span className="text-lg font-semibold text-secondary-blue tabular-nums sm:text-xl">{value}</span>
  </div>
)

/** Everything about one booking, for the customer or the artisan, with what they can do next */
const BookingDetailsSheet = ({ booking, viewer, onOpenChange }: BookingDetailsSheetProps) => {
  const isArtisan = viewer === "artisan"

  return (
    <DetailSheet open={booking !== null} onOpenChange={onOpenChange} title="Booking">
      {booking && (
        <div className="divide-y divide-hw-grey-200">
          <div className="flex flex-col gap-3 pb-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="text-lg font-semibold text-hw-grey-900">{bookingTitle(booking)}</h3>
              <BookingStatusBadge status={booking.status} viewer={viewer} />
            </div>
            <p className="text-sm text-hw-grey-700">{(isArtisan ? jobMeta(booking.status) : bookingMeta(booking.status)).hint}</p>
            {!isArtisan && <BookingProgress status={booking.status} />}
          </div>

          <div className="py-5">
            <JobRequest booking={booking} />
          </div>

          <div className="py-5">
          <section className="flex flex-col gap-3 rounded-xl bg-[#F3F4F7] p-4">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-secondary-blue">
              <Wallet className="size-4" />
              Price
            </h4>
            <div className="grid grid-cols-2 divide-x divide-black/10">
              <PriceFigure label={isArtisan ? "Their Budget" : "Your Budget"} value={formatNairaAmount(booking.budget)} />
              <PriceFigure
                label={isArtisan ? "Your Price" : "Artisan's Price"}
                value={booking.agreed_amount ? formatNairaAmount(booking.agreed_amount) : "Not Set Yet"}
                className="pl-4"
              />
            </div>
            {booking.agreed_amount && priceAboveBudget(booking) > 0 && (
              <p className="text-xs text-hw-grey-500">{formatNairaAmount(priceAboveBudget(booking))} above the budget.</p>
            )}
            {!isArtisan && referralDiscount(booking) > 0 && (
              <div className="border-t border-black/10 pt-2">
                <DetailRow label="Refer & Earn Discount" className="text-hw-text-green-solid">−{formatNairaAmount(referralDiscount(booking))}</DetailRow>
                <DetailRow label={booking.status === "Accepted" ? "You'll Pay" : "You Paid"}>{formatNairaAmount(customerPays(booking))}</DetailRow>
              </div>
            )}
            {isArtisan && booking.agreed_amount && (
              <div className="border-t border-black/10 pt-2">
                <DetailRow label="You Receive">{formatNairaAmount(artisanEarnings(bookingPrice(booking)))}</DetailRow>
              </div>
            )}
          </section>
          </div>

          <AdvanceSection booking={booking} viewer={viewer} />

          <DetailSection title="When and Where">
            <DetailRow label="Date">{formatSchedule(booking.scheduled_date, booking.scheduled_time)}</DetailRow>
            <DetailRow label="Address">{booking.address}</DetailRow>
            <DetailRow label="Requested">{formatActivityDate(booking.created_at)}</DetailRow>
          </DetailSection>

          <DetailSection title={isArtisan ? "Customer" : "Artisan"}>
            <DetailRow label="Name">{isArtisan ? booking.client : booking.artisan}</DetailRow>
            {booking.contact ? (
              <DetailRow label="Phone">
                <a href={`tel:${booking.contact}`} className="inline-flex items-center gap-1 font-medium text-hw-secondary">
                  <Phone className="size-3" />
                  {booking.contact}
                </a>
              </DetailRow>
            ) : (
              <p className="pt-1 text-xs text-hw-grey-500">Phone numbers are shared once the job is paid for.</p>
            )}
            <Button
              variant="outline"
              className="mt-2 w-full"
              render={<Link href={messagesRoute(viewer, bookingChatKey(booking.id))} />}
              nativeButton={false}
            >
              <MessageSquareText data-icon="inline-start" />
              {isArtisan ? "Message the Customer" : "Start a Conversation"}
            </Button>
            <ReportButton
              target={{ type: "BOOKING", id: booking.id }}
              subject="a problem with this booking"
              label={`Report ${isArtisan ? "the customer" : "the artisan"}`}
              className="mt-1 w-full"
            />
          </DetailSection>

          {booking.cancellation_reason && <Note title="Why It Was Cancelled">{booking.cancellation_reason}</Note>}
          {booking.dispute_reason && <Note title="Problem Reported">{booking.dispute_reason}</Note>}
          {booking.resolution_note && <Note title="How Our Team Settled It">{booking.resolution_note}</Note>}
          <BookingReview booking={booking} viewer={viewer} />

          <div className="flex justify-end pt-5 empty:hidden">
            {isArtisan ? <JobActions booking={booking} /> : <BookingActions booking={booking} expanded />}
          </div>
        </div>
      )}
    </DetailSheet>
  )
}

export default BookingDetailsSheet
