"use client"

import { useFormik } from "formik"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { ctaVariants } from "@/components/site/landing"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useContact } from "@/hooks/site/use-contact"
import { validationSchema } from "@/schema/validation-site"
import type { ContactUsType, FieldConfig } from "@/types/site/contact-us"

const fields: FieldConfig[] = [
  { name: "name", label: "Name", placeholder: "Your full name", autoComplete: "name" },
  { name: "phoneNumber", label: "Phone", placeholder: "Your phone number", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", placeholder: "you@example.com", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", placeholder: "How can we help?", type: "textarea" },
]

const controlClass = "rounded-xl border-site-chip-line bg-white px-4.5 text-base text-site-ink shadow-none placeholder:text-gray-500 md:text-base"

export const ContactForm = () => {
  const { mutate, isPending } = useContact()
  const form = useFormik<ContactUsType>({
    initialValues: { name: "", phoneNumber: "", email: "", message: "" },
    validationSchema,
    // Clear the form only once it has sent, so a failed send keeps the visitor's message
    onSubmit: (values, { resetForm }) => mutate(values, { onSuccess: () => resetForm() }),
  })

  return (
    <form noValidate onSubmit={form.handleSubmit} className="grid gap-6 rounded-3xl border border-site-line bg-site-cream p-5 sm:grid-cols-2 sm:p-8 xl:p-12">
      {fields.map(({ name, label, placeholder, type = "text", autoComplete }) => {
        const id = `contact-${name}`
        const error = form.touched[name] ? form.errors[name] : undefined
        const control = {
          id,
          placeholder,
          autoComplete,
          disabled: isPending,
          "aria-invalid": !!error,
          "aria-describedby": error ? `${id}-error` : undefined,
          ...form.getFieldProps(name),
        }

        return (
          <Field key={name} data-invalid={!!error} className={cn("gap-2", (name === "email" || name === "message") && "sm:col-span-2")}>
            <FieldLabel htmlFor={id} className="text-sm font-semibold text-site-ink">{label}</FieldLabel>
            {type === "textarea"
              ? <Textarea {...control} className={cn(controlClass, "min-h-45 py-4")} />
              : <Input {...control} type={type} className={cn(controlClass, "h-14")} />}
            <FieldError id={`${id}-error`}>{error}</FieldError>
          </Field>
        )
      })}
      <Button type="submit" disabled={isPending} className={cn(ctaVariants({ tone: "orange" }), "mt-2 w-fit sm:col-span-2")}>
        {isPending ? "Sending…" : "Send Message"}
        <ArrowRight />
      </Button>
    </form>
  )
}
