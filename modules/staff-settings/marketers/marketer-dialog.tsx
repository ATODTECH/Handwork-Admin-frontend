"use client"

import { useState } from "react"
import { CircleAlert } from "lucide-react"
import ComboboxField from "@/components/form/combobox-field"
import FormField from "@/components/form/form-field"
import SubmitButton from "@/components/form/submit-button"
import { CopyButton } from "@/components/shared/copy-button"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useSaveMarketer } from "@/hooks/admin/use-marketers"
import { AREA_STATES, areaOptions } from "@/lib/areas"
import { formLevelError, toFormErrors } from "@/lib/form-errors"
import { toApiError } from "@/lib/http/errors"
import type { Marketer, MarketerDetails } from "@/types/admin/marketers"

const PHONE = /^\+?\d{7,14}$/
const STATE_OPTIONS = AREA_STATES.map((state) => ({ value: state, label: state }))
const FIELDS = { name: "name", phone: "phone", state: "state", areas: "areas" } as const

/** The new marketer's code, ready to send to them */
const Added = ({ marketer, onDone }: { marketer: Marketer, onDone: () => void }) => (
  <>
    <DialogHeader>
      <DialogTitle>{marketer.name} has been added</DialogTitle>
      <DialogDescription>Send them this code. People they sign up enter it as the referral code on the signup form.</DialogDescription>
    </DialogHeader>
    <div className="flex items-center justify-between gap-3 rounded-xl border border-hw-border bg-muted px-4 py-3">
      <code className="text-xl font-semibold tracking-widest text-hw-grey-900">{marketer.code}</code>
      <CopyButton text={marketer.code} />
    </div>
    <DialogFooter>
      <Button onClick={onDone}>Done</Button>
    </DialogFooter>
  </>
)

interface MarketerFormProps {
  /** Undefined when adding */
  marketer?: Marketer
  /** Everyone already added: areas typed in for them are offered too */
  marketers: Marketer[]
  onSaved: (marketer: Marketer) => void
  onCancel: () => void
}

const MarketerForm = ({ marketer, marketers, onSaved, onCancel }: MarketerFormProps) => {
  const save = useSaveMarketer()
  const [values, setValues] = useState<MarketerDetails>({
    name: marketer?.name ?? "",
    phone: marketer?.phone ?? "",
    state: marketer?.state ?? "",
    areas: marketer?.areas ?? [],
  })
  const [touched, setTouched] = useState(false)
  const apiError = save.error ? toApiError(save.error) : null
  const apiErrors = apiError ? toFormErrors(apiError, FIELDS) : {}
  const formError = formLevelError(apiError, FIELDS)

  const details = { ...values, name: values.name.trim(), phone: values.phone.replace(/[\s-]/g, "") }
  const invalid: Partial<Record<keyof MarketerDetails, string>> = {
    name: details.name ? undefined : "Enter their full name.",
    phone: PHONE.test(details.phone) ? undefined : "Enter a valid phone number, e.g. 08012345678",
    state: details.state ? undefined : "Choose a state.",
    areas: details.areas.length ? undefined : "Choose at least one area.",
  }
  const areas = areaOptions(values.state, marketers.filter(({ state }) => values.state && state === values.state).flatMap(({ areas }) => areas))
  const errorFor = (field: keyof MarketerDetails) => invalid[field] ?? apiErrors[field]

  const change = (next: Partial<MarketerDetails>) => {
    if (save.error) save.reset()
    setValues({ ...values, ...next })
  }

  /** Areas belong to the state, so a new one starts them again. With none set before, they're kept */
  const changeState = (state: string | null) => {
    if ((state ?? "") !== values.state) change({ state: state ?? "", areas: values.state ? [] : values.areas })
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setTouched(true)
    if (Object.values(invalid).some(Boolean)) return
    save.mutate({ ...details, id: marketer?.id }, { onSuccess: onSaved })
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <DialogHeader>
        <DialogTitle>{marketer ? `Edit ${marketer.name}` : "Add a Marketer"}</DialogTitle>
        <DialogDescription>
          {marketer ? `Their code stays ${marketer.code}.` : "We'll generate a 6-digit referral code for them. They don't need an account."}
        </DialogDescription>
      </DialogHeader>
      <FormField
        name="marketer-name" label="Full Name" value={values.name} disabled={save.isPending}
        onChange={(event) => change({ name: event.target.value })} error={errorFor("name")} touched={touched}
      />
      <FormField
        name="marketer-phone" label="Phone" type="tel" value={values.phone} disabled={save.isPending}
        onChange={(event) => change({ phone: event.target.value })} error={errorFor("phone")} touched={touched}
      />
      <ComboboxField
        name="marketer-state" label="State" placeholder="Choose a state"
        options={STATE_OPTIONS} value={values.state || null} disabled={save.isPending}
        onValueChange={changeState} error={errorFor("state")} touched={touched}
      />
      <ComboboxField
        multiple toNewValue={(area) => area}
        name="marketer-areas" label="Areas They Cover" placeholder={values.state ? `Search areas in ${values.state}` : "Choose a state first"}
        description="Pick as many as you need. If one isn't listed, type it and choose Add."
        options={areas} value={values.areas} disabled={!values.state || save.isPending}
        onValueChange={(areas) => change({ areas })} error={values.state ? errorFor("areas") : undefined} touched={touched}
      />
      {formError && (
        <p role="alert" className="flex items-center gap-2 text-sm text-destructive">
          <CircleAlert className="size-4" />
          {formError}
        </p>
      )}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel} disabled={save.isPending}>
          Cancel
        </Button>
        <SubmitButton pending={save.isPending} pendingText="Saving…" size="default">
          {marketer ? "Save Changes" : "Add Marketer"}
        </SubmitButton>
      </DialogFooter>
    </form>
  )
}

interface MarketerDialogProps {
  /** "new" to add one, a marketer to edit them, null when closed */
  target: Marketer | "new" | null
  marketers: Marketer[]
  onClose: () => void
}

const MarketerDialog = ({ target, marketers, onClose }: MarketerDialogProps) => {
  const [added, setAdded] = useState<Marketer | null>(null)
  const close = () => {
    setAdded(null)
    onClose()
  }
  return (
    <Dialog open={target !== null} onOpenChange={(open) => !open && close()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        {added ? (
          <Added marketer={added} onDone={close} />
        ) : target && (
          <MarketerForm
            marketer={target === "new" ? undefined : target}
            marketers={marketers}
            onSaved={(marketer) => (target === "new" ? setAdded(marketer) : close())}
            onCancel={close}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

export default MarketerDialog
