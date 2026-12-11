"use client"

import { Compass } from "lucide-react"
import { startProductTour } from "@/components/account/product-tour"
import { Button } from "@/components/ui/button"
import { useArtisanApproved } from "@/hooks/account/use-artisan-onboarding"
import { ARTISAN_TOUR_ID, CUSTOMER_TOUR_ID } from "@/lib/tours"

/** Replays the dashboard tour. Artisans only get it once approved, as the tour shows locked pages otherwise. */
const TakeTourButton = ({ role }: { role: "customer" | "artisan" }) => {
  const artisanApproved = useArtisanApproved()
  if (role === "artisan" && !artisanApproved) return null

  return (
    <Button variant="outline" onClick={() => startProductTour(role === "artisan" ? ARTISAN_TOUR_ID : CUSTOMER_TOUR_ID)}>
      <Compass data-icon="inline-start" />
      Take the tour
    </Button>
  )
}

export default TakeTourButton
