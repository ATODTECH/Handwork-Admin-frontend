import Link from "next/link"
import { ArrowRight, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ACCOUNT_ROUTES } from "@/lib/routes"

/** "Can't find the right artisan?": the way from browsing to posting a request */
const PostRequestPrompt = () => (
  <div className="flex flex-col gap-4 rounded-xl border border-[#DDE2F7] bg-[#F0F3FF] p-4 sm:flex-row sm:items-center sm:px-5">
    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#E1E6FB] text-secondary-blue">
      <FileText className="size-5" />
    </span>
    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
      <p className="text-sm font-semibold text-secondary-blue">Can&apos;t find the right artisan?</p>
      <p className="text-xs text-hw-grey-500">Describe your job so artisans can respond to your request.</p>
    </div>
    <Button variant="outline" className="bg-white" render={<Link href={ACCOUNT_ROUTES.customerNewRequest} />} nativeButton={false}>
      Post a Request
      <ArrowRight data-icon="inline-end" />
    </Button>
  </div>
)

export default PostRequestPrompt
