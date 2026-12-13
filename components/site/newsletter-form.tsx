"use client"

import { FormikHelpers, useFormik } from "formik"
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
    <div className="flex flex-col gap-8 rounded-3xl bg-site-panel/40 p-6 sm:p-12 lg:flex-row lg:items-center lg:gap-12">
      <div className="flex flex-1 flex-col gap-2.5">
        <h2 className="text-2xl font-bold tracking-[-0.01em] sm:text-[34px] sm:leading-9.75">Stay Connected With Us</h2>
        <p className="max-w-115 text-base leading-6.5 text-site-muted-dark">
          New services, expert tips, opportunities, platform updates and offers, straight to your inbox.
        </p>
      </div>
      <form noValidate onSubmit={form.handleSubmit} className="flex flex-1 flex-col gap-2.5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex flex-1 flex-col gap-1">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Email address"
              value={form.values.email}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              aria-invalid={!!error}
              aria-describedby={error ? "newsletter-error" : undefined}
              className="h-13 w-full rounded-xl border border-white/30 bg-[#0F1720] px-4.5 text-base text-white outline-none placeholder:text-site-muted-dark focus-visible:border-secondary-orange focus-visible:ring-3 focus-visible:ring-secondary-orange/40"
            />
            {error && <p id="newsletter-error" className="text-xs text-red-300">{error}</p>}
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="h-13 cursor-pointer rounded-xl bg-secondary-orange px-6.5 text-base font-semibold text-secondary-blue transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Subscribe
          </button>
        </div>
        <p className="text-[13px] text-site-muted-dark">Unsubscribe at any time.</p>
      </form>
    </div>
  )
}
