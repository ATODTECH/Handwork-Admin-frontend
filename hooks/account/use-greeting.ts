import { useAccountProfile } from "@/hooks/site/use-auth"

/** "Welcome back, Ada"; no time-of-day greeting, since the user's time zone isn't known */
export const useGreeting = () => {
  const firstName = useAccountProfile()?.name.split(" ")[0]
  return firstName ? `Welcome back, ${firstName}` : "Welcome back"
}
