import { Metadata } from "next"
import ArtisanVerificationIndex from "@/modules/artisan-verification"

export const metadata: Metadata = {
  title: "Artisans - HandWorkExpert",
}

const ArtisansPage = () => <ArtisanVerificationIndex />

export default ArtisansPage
