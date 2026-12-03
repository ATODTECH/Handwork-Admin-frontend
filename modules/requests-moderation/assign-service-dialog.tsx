"use client"

import { useFormik } from "formik"
import * as Yup from "yup"
import { CircleAlert } from "lucide-react"
import ChoiceCardGroup from "@/components/form/choice-card-group"
import ComboboxField from "@/components/form/combobox-field"
import FormField from "@/components/form/form-field"
import { fieldState, textFieldProps, touch } from "@/components/form/formik-field-props"
import SubmitButton from "@/components/form/submit-button"
import TextareaField from "@/components/form/textarea-field"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { useAssignService } from "@/hooks/admin/use-requests"
import { useAdminCategories, useAdminServices } from "@/hooks/admin/use-services"
import { formLevelError, toFormErrors } from "@/lib/form-errors"
import { toApiError } from "@/lib/http/errors"
import type { RequestDetailForStaff } from "@/types/admin/requests"

type Mode = "existing" | "new"

interface AssignValues {
  mode: Mode
  serviceId: number | null
  name: string
  description: string
  categoryId: number | null
  sameName: boolean
}

const API_FIELDS: Record<string, keyof AssignValues> = {
  service: "serviceId",
  new_service: "name",
  description: "description",
  category: "categoryId",
}

const MODES = [
  { value: "existing" as const, label: "A service we have", description: "It was listed, or close enough" },
  { value: "new" as const, label: "A new service", description: "Add it to our list now" },
]

const schema = Yup.object({
  mode: Yup.mixed<Mode>().oneOf(["existing", "new"]).required(),
  serviceId: Yup.number().nullable().when("mode", {
    is: "existing",
    then: (field) => field.required("Choose the service"),
  }),
  name: Yup.string().trim().max(80, "Keep it under 80 characters").when("mode", {
    is: "new",
    then: (field) => field.required("Name the service").min(3, "Name the service in a few words"),
  }),
  description: Yup.string().trim().max(1000, "Keep it under 1,000 characters"),
  categoryId: Yup.number().nullable(),
  sameName: Yup.boolean(),
})

interface AssignServiceDialogProps {
  request: RequestDetailForStaff
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * Moves a request for a service we don't list onto a real one, so artisans who offer it find the request. A new
 * service is added to the list (and to the category) at the same time.
 */
const AssignServiceDialog = ({ request, open, onOpenChange }: AssignServiceDialogProps) => {
  const services = useAdminServices()
  const categories = useAdminCategories()
  const assign = useAssignService()

  const formik = useFormik<AssignValues>({
    initialValues: {
      mode: "new",
      serviceId: null,
      name: request.custom_service,
      description: "",
      categoryId: request.category_id,
      sameName: true,
    },
    enableReinitialize: true,
    validationSchema: schema,
    onSubmit: async (values, { setErrors }) => {
      try {
        await assign.mutateAsync({
          id: request.id,
          ...(values.mode === "existing"
            ? { service: values.serviceId! }
            : { new_service: values.name.trim(), description: values.description.trim() }),
          category: values.categoryId,
          same_name: values.sameName,
        })
        close(false)
      } catch (error) {
        setErrors(toFormErrors(toApiError(error), API_FIELDS))
      }
    },
  })

  const close = (next: boolean) => {
    if (next) return
    formik.resetForm()
    assign.reset()
    onOpenChange(false)
  }

  const { values, setFieldValue, isSubmitting } = formik
  const serviceOptions = (services.data ?? [])
    .filter(({ active }) => active)
    .map(({ id, name }) => ({ value: id, label: name }))
  const categoryOptions = (categories.data ?? []).map(({ id, name }) => ({ value: id, label: name }))
  const formError = formLevelError(assign.error ? toApiError(assign.error) : null, API_FIELDS)

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-lg">
        <form noValidate onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
          <DialogHeader>
            <DialogTitle>Move to a listed service</DialogTitle>
            <DialogDescription>
              {request.customer.name} asked for &ldquo;{request.custom_service}&rdquo;. Once it&apos;s on a listed service, artisans who
              offer that service can find it and are told about it.
            </DialogDescription>
          </DialogHeader>

          <ChoiceCardGroup
            {...fieldState(formik, "mode")}
            legend="Move it to"
            columns={2}
            options={MODES}
            value={values.mode}
            disabled={isSubmitting}
            onValueChange={(mode) => setFieldValue("mode", mode)}
          />

          {values.mode === "existing" ? (
            <ComboboxField
              {...fieldState(formik, "serviceId")}
              label="Service"
              placeholder={services.isPending ? "Loading…" : "Choose a service"}
              options={serviceOptions}
              value={values.serviceId}
              disabled={isSubmitting}
              onValueChange={(id) => setFieldValue("serviceId", id)}
              onTouch={touch(formik, "serviceId")}
            />
          ) : (
            <>
              <FormField {...textFieldProps(formik, "name")} label="Service name" placeholder="e.g. Pool Cleaning" maxLength={80} />
              <TextareaField
                {...textFieldProps(formik, "description")}
                label="Description (optional)"
                placeholder="What the service covers. Artisans see this when they pick their services."
                maxLength={1000}
              />
            </>
          )}

          <ComboboxField
            {...fieldState(formik, "categoryId")}
            label="Category"
            description={
              request.category_id
                ? "The service is added to this category too."
                : "The customer chose “Not listed”. Pick the category it belongs in."
            }
            placeholder={categories.isPending ? "Loading…" : "Choose a category"}
            options={categoryOptions}
            value={values.categoryId}
            disabled={isSubmitting}
            onValueChange={(id) => setFieldValue("categoryId", id)}
            onTouch={touch(formik, "categoryId")}
          />

          <Field orientation="horizontal">
            <Checkbox
              id="sameName"
              checked={values.sameName}
              disabled={isSubmitting}
              onCheckedChange={(checked) => setFieldValue("sameName", checked === true)}
            />
            <FieldLabel htmlFor="sameName" className="font-normal">
              Also move other open requests that asked for &ldquo;{request.custom_service}&rdquo;
            </FieldLabel>
          </Field>

          {formError && (
            <p role="alert" className="flex items-start gap-2 rounded-lg bg-[#FFF0EF] px-3 py-2.5 text-sm text-[#C2271D]">
              <CircleAlert className="mt-0.5 size-4 shrink-0" />
              {formError}
            </p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" disabled={isSubmitting} onClick={() => close(false)}>Cancel</Button>
            <SubmitButton pending={isSubmitting} pendingText="Moving…">Move request</SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AssignServiceDialog
