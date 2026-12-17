import PasswordField from "@/components/form/password-field"
import type { FormFieldProps } from "@/components/form/form-field"

/** Asked before money moves from an account that's also used as a customer (see `useNeedsPassword`) */
const ConfirmPasswordField = (props: Omit<FormFieldProps, "type" | "endAddon" | "label" | "description" | "autoComplete">) => (
  <PasswordField
    {...props}
    label="Your Password"
    description="You also use this account as a customer, so we check it's you before money moves."
    autoComplete="current-password"
  />
)

export default ConfirmPasswordField
