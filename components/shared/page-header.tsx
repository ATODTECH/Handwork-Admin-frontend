import AccountPageHeader from "@/components/account/page-header"

interface DetailHeaderProps {
  title: string
  description?: string
  action: React.ReactNode
  /** Marker the admin page tours point at; "page-header" by default */
  tour?: string
}

/** An admin page's title row, in the same style as the customer and artisan dashboards */
export const PageHeader = ({ title, description, action, tour = "page-header" }: DetailHeaderProps) => (
  <AccountPageHeader title={title} description={description} actions={action} tour={tour} />
)
