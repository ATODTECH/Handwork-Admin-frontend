"use client"

import type { LucideIcon } from "lucide-react"
import { cn } from "cn"
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet, FieldTitle } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { fieldErrorId, isFieldInvalid } from "./field-frame"

export interface ChoiceOption<T extends string> {
  value: T
  label: string
  description?: string
  icon?: LucideIcon
}

interface ChoiceCardGroupProps<T extends string> {
  name: string
  legend: string
  options: ChoiceOption<T>[]
  value: T
  onValueChange: (value: T) => void
  error?: string
  touched?: boolean
  disabled?: boolean
  /** Grid columns from the `sm` breakpoint up (cards and tiles) */
  columns?: 1 | 2 | 3
  /**
   * `card`: icon, text, then the radio. `tile`: a compact card with the radio first, tinted when chosen.
   * `pill`: small inline options that wrap, for short labels.
   */
  variant?: "card" | "tile" | "pill"
  /** Extra classes for each tile or pill, e.g. a taller pill to line up with an input beside it */
  optionClassName?: string
}

const COLUMNS = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" } as const

// Tiles and pills: the radio goes orange and the option takes a soft orange tint when chosen
const COMPACT_OPTION =
  "flex cursor-pointer gap-2 rounded-lg border border-[#CBD4E4] bg-white px-2.5 transition-colors hover:bg-[#FAFAFD] has-data-checked:border-[#DC9D88] has-data-checked:bg-[#FFF2EB] has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-hw-primary/30 has-disabled:cursor-not-allowed has-disabled:opacity-50"
const COMPACT_RADIO = "size-3.5! data-checked:border-hw-primary! data-checked:bg-hw-primary! [&_[data-slot=radio-group-indicator]]:size-3.5! [&_span]:size-1.5!"
const COMPACT_TITLE = "text-xs leading-[18px] font-semibold text-secondary-blue group-has-data-checked/option:text-[#873E27]"

/** A radio group drawn as selectable cards (shadcn RadioGroup + Field "choice card" pattern). */
const ChoiceCardGroup = <T extends string>({
  name,
  legend,
  options,
  value,
  onValueChange,
  error,
  touched,
  disabled,
  columns = 1,
  variant = "card",
  optionClassName,
}: ChoiceCardGroupProps<T>) => {
  const showError = isFieldInvalid({ error, touched })

  if (variant !== "card") {
    const pill = variant === "pill"
    return (
      <FieldSet data-invalid={showError}>
        {/* A legend sits outside the fieldset's flex gap, so its margin sets the space below it */}
        <FieldLegend variant="label" className="text-[13px] font-semibold text-secondary-blue">{legend}</FieldLegend>
        <RadioGroup
          name={name}
          value={value}
          onValueChange={(next) => onValueChange(next as T)}
          disabled={disabled}
          aria-invalid={showError}
          aria-describedby={showError ? fieldErrorId(name) : undefined}
          className={pill ? "flex flex-wrap gap-2" : cn("grid-cols-1 gap-2.5", COLUMNS[columns])}
        >
          {options.map(({ value: optionValue, label, description }) => (
            <label
              key={optionValue}
              className={cn("group/option", COMPACT_OPTION, pill ? "min-h-9 items-center" : "min-h-14 items-start py-2", optionClassName)}
            >
              <RadioGroupItem value={optionValue} className={cn(COMPACT_RADIO, !pill && "mt-0.5")} />
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className={COMPACT_TITLE}>{label}</span>
                {description && !pill && <span className="text-xs leading-4 text-[#535E77]">{description}</span>}
              </span>
            </label>
          ))}
        </RadioGroup>
        {showError && <FieldError id={fieldErrorId(name)}>{error}</FieldError>}
      </FieldSet>
    )
  }

  return (
    <FieldSet data-invalid={showError}>
      <FieldLegend variant="label">{legend}</FieldLegend>
      <RadioGroup
        name={name}
        value={value}
        onValueChange={(next) => onValueChange(next as T)}
        disabled={disabled}
        aria-invalid={showError}
        aria-describedby={showError ? fieldErrorId(name) : undefined}
        className={cn("grid-cols-1", COLUMNS[columns])}
      >
        {options.map(({ value: optionValue, label, description, icon: Icon }) => {
          const id = `${name}-${optionValue}`
          return (
            <FieldLabel key={optionValue} htmlFor={id} className="w-full">
              <Field orientation="horizontal">
                {Icon && (
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-hw-secondary">
                    <Icon className="size-4" />
                  </span>
                )}
                <FieldContent>
                  <FieldTitle>{label}</FieldTitle>
                  {description && <FieldDescription>{description}</FieldDescription>}
                </FieldContent>
                <RadioGroupItem value={optionValue} id={id} />
              </Field>
            </FieldLabel>
          )
        })}
      </RadioGroup>
      {showError && <FieldError id={fieldErrorId(name)}>{error}</FieldError>}
    </FieldSet>
  )
}

export default ChoiceCardGroup
