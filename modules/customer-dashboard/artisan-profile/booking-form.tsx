"use client"

import Link from "next/link"
import { useFormik } from "formik"
import { Info, Paperclip } from "lucide-react"
import ComboboxField from "@/components/form/combobox-field"
import DateField from "@/components/form/date-field"
import FormField from "@/components/form/form-field"
import { fieldState, textFieldProps, touch } from "@/components/form/formik-field-props"
import TextareaField from "@/components/form/textarea-field"
import TimeField from "@/components/form/time-field"
import { useBookArtisan } from "@/hooks/account/use-marketplace"
import { formLevelError, toFormErrors } from "@/lib/form-errors"
import { toApiError } from "@/lib/http/errors"
import { priceRange } from "@/lib/marketplace"
import { requestQuoteRoute } from "@/lib/routes"
import StepForm from "@/components/form/step-form"
import { bookingSchema, type BookingFormValues } from "@/schema/validation-booking"
import type { PublicArtisan } from "@/types/account/marketplace"

const DESCRIPTION_MAX = 1000

const API_FIELDS: Record<string, keyof BookingFormValues> = {
  services: "serviceIds",
  description: "description",
  budget: "budget",
  address: "address",
  scheduled_date: "date",
  scheduled_time: "time",
}

const NairaAddon = <span className="text-hw-grey-700">₦</span>

/** The booking request: the artisan then accepts with a final price, or declines */
const BookingForm = ({ artisan }: { artisan: PublicArtisan }) => {
  const { mutateAsync, error, isPending } = useBookArtisan()
  const services = artisan.skill?.services ?? []
  const serviceOptions = services.map(({ id, name }) => ({ value: id, label: name }))

  const formik = useFormik<BookingFormValues>({
    initialValues: {
      // Nothing to choose when they only offer one service
      serviceIds: services.length === 1 ? [services[0].id] : [],
      description: "",
      budget: "",
      address: "",
      date: "",
      time: "",
    },
    validationSchema: bookingSchema,
    onSubmit: async (values, { setErrors }) => {
      const { serviceIds, description, budget, address, date, time } = bookingSchema.cast(values)
      try {
        await mutateAsync({ artisanId: artisan.id, serviceIds, description, budget, address, date, time })
      } catch (saveError) {
        setErrors(toFormErrors(toApiError(saveError), API_FIELDS))
      }
    },
  })

  return (
    <StepForm
      onSubmit={formik.handleSubmit}
      pending={isPending}
      submitLabel="Send booking request"
      pendingLabel="Sending…"
      formError={formLevelError(error, API_FIELDS)}
      wideSubmit
      note={
        <>
          <Info className="size-3.5 shrink-0" />
          No payment is required until you accept the price.
        </>
      }
    >
      {artisan.skill && (
        <div className="flex flex-col gap-0.5 rounded-lg bg-[#FCE9E1] px-3 py-2.5">
          <span className="text-xs text-[#74321F]">Listed price range</span>
          <span className="text-base font-semibold text-secondary-blue tabular-nums">{priceRange(artisan.skill)}</span>
        </div>
      )}

      <FormField
        {...textFieldProps(formik, "budget", { digits: true })}
        label="Your budget"
        placeholder="15000"
        startAddon={NairaAddon}
      />

      <ComboboxField
        {...fieldState(formik, "serviceIds")}
        multiple
        label="Service"
        placeholder="Pick a service"
        options={serviceOptions}
        value={formik.values.serviceIds}
        onValueChange={(ids) => formik.setFieldValue("serviceIds", ids)}
        onTouch={touch(formik, "serviceIds")}
      />

      <TextareaField
        {...textFieldProps(formik, "description")}
        label="Job description"
        placeholder="Describe the issue and what you need done."
        maxLength={DESCRIPTION_MAX}
      />

      <FormField
        {...textFieldProps(formik, "address")}
        label="Job location"
        placeholder="House number, street and area"
        autoComplete="street-address"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <DateField
          {...fieldState(formik, "date")}
          label="Preferred date"
          disablePast
          value={formik.values.date}
          onValueChange={(date) => formik.setFieldValue("date", date)}
          onTouch={touch(formik, "date")}
        />
        <TimeField
          {...fieldState(formik, "time")}
          label="Time"
          value={formik.values.time}
          onValueChange={(time) => formik.setFieldValue("time", time)}
          onTouch={touch(formik, "time")}
        />
      </div>

      {/* Bookings can't carry photos; a quote request can */}
      <Link
        href={requestQuoteRoute(artisan.id)}
        className="flex w-fit items-center gap-2 rounded-sm text-sm font-medium text-secondary-blue outline-none hover:underline focus-visible:ring-3 focus-visible:ring-hw-primary/40"
      >
        <Paperclip className="size-4" />
        Add photos
        <span className="text-xs font-normal text-hw-grey-500">(sends a detailed quote request instead)</span>
      </Link>
    </StepForm>
  )
}

export default BookingForm
