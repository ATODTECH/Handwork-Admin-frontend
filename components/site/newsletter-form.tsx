"use client"

import { FormikHelpers, useFormik } from "formik"
import { Mail } from "lucide-react"
import { useSubscribe } from "@/hooks/site/use-contact"
import { validationSubSchema } from "@/schema/validation-site"
import type { SubscribeType } from "@/types/site/contact-us"

/** "Stay connected" email sign-up, in the footer */
export const NewsletterForm = () => {
  const { mutate, isPending } = useSubscribe()
  const form = useFormik<SubscribeType>({
    initialValues: { email: "" },
    validationSchema: validationSubSchema,
    onSubmit: (values, { resetForm }: FormikHelpers<SubscribeType>) => {
      mutate(values, { onSuccess: () => resetForm() })
    },
  })
  const error = form.touched.email && form.errors.email

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
      <Mail className="size-7 text-secondary-orange" />
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold sm:text-2xl">Stay connected with us</h2>
        <p className="text-sm leading-6 text-white/70">
          New services, expert tips, opportunities, platform updates and offers, straight to your inbox.
        </p>
      </div>
      <form noValidate onSubmit={form.handleSubmit} className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
        <div className="flex flex-1 flex-col gap-1">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter your email address"
            value={form.values.email}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            aria-invalid={!!error}
            aria-describedby={error ? "newsletter-error" : undefined}
            className="h-12 w-full rounded-lg bg-white px-4 text-sm text-primary-text outline-none placeholder:text-hw-grey-500 focus-visible:ring-3 focus-visible:ring-secondary-orange/50"
          />
          {error && <p id="newsletter-error" className="text-xs text-red-300">{error}</p>}
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="h-12 cursor-pointer rounded-lg bg-secondary-orange px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Subscribe
        </button>
      </form>
      <p className="text-xs text-white/50">Unsubscribe at any time.</p>
    </div>
  )
}
