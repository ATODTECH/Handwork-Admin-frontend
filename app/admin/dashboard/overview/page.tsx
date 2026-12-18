import DashboardOverview from '@/modules/dashboard';
import { Metadata, NextPage } from 'next'

export const metadata: Metadata = {
  title: "Dashboard - HandWorkExpert",
  description: "Welcome back, Admin. HandWorkExpert overview and quick metrics.",
};

const Overview: NextPage = () => {
  return (
    <>
      <DashboardOverview />
    </>
  )
}

export default Overview