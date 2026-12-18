import { Metadata } from 'next'
import AdminLogin from '@/modules/admin-login'

export const metadata: Metadata = {
  title: "Login - HandWorkExpert",
  description: "Sign in to the HandWorkExpert admin console.",
};

const Login = () => {
  return <AdminLogin />
}

export default Login
