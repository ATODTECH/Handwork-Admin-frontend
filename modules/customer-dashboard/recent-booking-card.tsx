"use client"

import { useState } from "react"
import Link from "next/link"
import { LayoutGrid, MessageSquareText } from "lucide-react"
import { AdvanceNotice } from "@/components/account/bookings/advance-section"
import { BookingFacts } from "@/components/account/bookings/booking-list"
import BookingDetailsSheet from "@/components/account/bookings/booking-details-sheet"
import BookingStatusBadge from "@/components/account/bookings/booking-status-badge"
import CategoryVisual from "@/components/shared/category-visual"
import { Button } from "@/components/ui/button"
import { useServiceVisuals } from "@/hooks/account/use-service-visuals"
import { openAdvance } from "@/lib/advances"
import { bookingMeta, bookingPrice, bookingTitle, canMessage } from "@/lib/bookings"
import { formatNairaAmount } from "@/lib/format"
import { bookingChatKey, messagesRoute } from "@/lib/routes"
import { CATEGORY_LINKS } from "@/modules/site/categories-details/data"
import type { Booking } from "@/types/account/dashboard"
import { softButton } from "./requests"

interface RecentBookingCardProps {
  booking: Booking
  visual?: (typeof CATEGORY_LINKS)[number]
  /** The price, note and button in a grey panel (Bookings), rather than beside a rule (the overview) */
  panel?: boolean
  onOpen: () => void
}

const RecentBookingCard = ({ booking, visual, panel, onOpen }: RecentBookingCardProps) => {
  const hasAdvance = !!openAdvance(booking.advance?.requests)
  const note = hasAdvance ? (
    <AdvanceNotice booking={booking} viewer="customer" className="font-normal" />
  ) : (
    <p className={`line-clamp-3 text-xs leading-snug ${panel ? "text-hw-grey-700" : "font-light text-hw-secondary"}`}>{bookingMeta(booking.status).hint}</p>
  )

  return (
    <article className="flex flex-col gap-4 rounded-xl border border-black/15 bg-white p-3.5 sm:flex-row sm:items-stretch">
      <div className="relative aspect-video shrink-0 overflow-hidden rounded-lg sm:aspect-auto sm:h-30 sm:w-42">
        <CategoryVisual image={visual?.image} icon={visual?.icon ?? LayoutGrid} sizes="(min-width: 640px) 168px, 100vw" />
        <BookingStatusBadge status={booking.status} className="absolute bottom-1.5 left-1.5 h-5 px-2 text-[11px]" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3">
        <div className="flex flex-col gap-2">
          <h3 className="truncate text-base font-semibold text-hw-grey-900">{bookingTitle(booking)}</h3>
          <BookingFacts booking={booking} />
        </div>
        {booking.description && (
          <p className="truncate rounded-md bg-[#F0F3FF] px-2.5 py-2 text-xs text-hw-grey-700">{booking.description}</p>
        )}
        {canMessage(booking) && (
          <Button
            variant="outline"
            size="sm"
            className="w-fit"
            render={<Link href={messagesRoute("customer", bookingChatKey(booking.id))} />}
            nativeButton={false}
          >
            <MessageSquareText data-icon="inline-start" />
            Start a Conversation
          </Button>
        )}
      </div>

      {panel ? (
        <div className="flex shrink-0 flex-col gap-3 border-t border-black/10 pt-3 sm:w-56 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3.5">
          <div className="flex h-full flex-col items-start gap-2 rounded-lg bg-[#F7F7F9] p-3">
            <span className="text-lg font-semibold text-hw-grey-900 tabular-nums">{formatNairaAmount(bookingPrice(booking))}</span>
            {note}
            <Button variant="secondary" size="sm" className={`mt-auto ${softButton}`} onClick={onOpen}>
              View Details
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex shrink-0 flex-col gap-3 border-t border-black/10 pt-3 sm:w-44 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
          <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-start">
            <span className="text-base font-semibold text-hw-grey-900 tabular-nums">{formatNairaAmount(bookingPrice(booking))}</span>
            <Button size="sm" className="h-7 px-5 text-xs" onClick={onOpen}>
              Details
            </Button>
          </div>
          {note}
        </div>
      )}
    </article>
  )
}

/** Bookings as photo cards; Details opens the full booking */
const RecentBookings = ({ bookings, panel }: { bookings: Booking[], panel?: boolean }) => {
  const visuals = useServiceVisuals()
  const [openId, setOpenId] = useState<number | null>(null)
  // Looked up by id, so the sheet shows the booking as it changes (e.g. after paying)
  const open = bookings.find(({ id }) => id === openId) ?? null

  return (
    <>
      <div className="flex flex-col gap-3">
        {bookings.map((booking) => (
          <RecentBookingCard
            key={booking.id}
            booking={booking}
            visual={visuals.get(booking.services[0])}
            panel={panel}
            onOpen={() => setOpenId(booking.id)}
          />
        ))}
      </div>
      <BookingDetailsSheet booking={open} viewer="customer" onOpenChange={(next) => !next && setOpenId(null)} />
    </>
  )
}

export default RecentBookings
