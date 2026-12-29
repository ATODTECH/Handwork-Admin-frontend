import * as Yup from "yup"
import { NIGERIAN_STATES } from "@/lib/locations"
import { acceptsFile, DOCUMENT_UPLOAD } from "@/lib/uploads"
import type { IdDocumentType, WorkAvailability } from "@/types/account/artisan"

/** Profile and work photos: the API stores them as Django ImageFields, so only raster images */
export const IMAGE_UPLOAD = {
  accept: ["image/jpeg", "image/png", "image/webp"],
  maxBytes: 5 * 1024 * 1024,
  label: "JPG, PNG or WEBP, up to 5MB",
} as const

/** The ID can also be a document, e.g. a NIN slip downloaded as a PDF */
export const ID_UPLOAD = {
  accept: [...IMAGE_UPLOAD.accept, ...DOCUMENT_UPLOAD.accept],
  maxBytes: 5 * 1024 * 1024,
  label: `A photo (JPG, PNG, WEBP) or a document (${DOCUMENT_UPLOAD.label}), up to 5MB`,
} as const

export const MAX_WORK_PHOTOS = 3

/** A naira amount typed as text: digits, optionally with thousands separators */
export const nairaAmount = (label: string) =>
  Yup.number()
    .transform((_, original) => (original === "" ? undefined : Number(String(original).replace(/,/g, ""))))
    .typeError(`${label} must be a number`)
    .required(`${label} is required`)
    .min(500, `${label} must be at least ₦500`)
    .max(100_000_000, `${label} is too high`)

const imageFile = Yup.mixed<File>()
  .test("type", "Upload a JPG, PNG or WEBP image", (file) => !file || (IMAGE_UPLOAD.accept as readonly string[]).includes(file.type))
  .test("size", "Each image must be 5MB or smaller", (file) => !file || file.size <= IMAGE_UPLOAD.maxBytes)

export const identitySchema = Yup.object({
  nin: Yup.string()
    .trim()
    .required("NIN is required")
    .matches(/^\d{11}$/, "NIN must be exactly 11 digits"),
  documentType: Yup.mixed<IdDocumentType>().oneOf(["DL", "PSP", "NIN", "VC"]).required("Choose a document type"),
  document: Yup.mixed<File>()
    .test("type", `Upload a photo, or a ${DOCUMENT_UPLOAD.label} file`, (file) => !file || acceptsFile(file, ID_UPLOAD.accept))
    .test("size", "Your ID must be 5MB or smaller", (file) => !file || file.size <= ID_UPLOAD.maxBytes)
    .required("Upload a photo or document of your ID"),
})

// `User.state` and `User.city` are 40 characters on the API
export const locationSchema = Yup.object({
  state: Yup.string().oneOf<string>([...NIGERIAN_STATES], "Choose your state").required("Choose your state"),
  city: Yup.string()
    .trim()
    .required("City or area is required")
    .min(2, "Enter your city or area")
    .max(40, "Keep it under 40 characters"),
  address: Yup.string()
    .trim()
    .required("Address is required")
    .min(5, "Enter a street or landmark customers can find")
    .max(250, "Keep it under 250 characters"),
})

export const servicesSchema = Yup.object({
  serviceIds: Yup.array(Yup.number().required()).min(1, "Pick at least one service").required(),
  description: Yup.string()
    .trim()
    .required("Describe your experience")
    .min(30, "Write at least 30 characters so customers know what to expect")
    .max(1000, "Keep it under 1,000 characters"),
  baseCharge: nairaAmount("Lowest charge"),
  capCharge: nairaAmount("Highest charge").min(Yup.ref("baseCharge"), "Highest charge can't be below your lowest charge"),
  availability: Yup.mixed<WorkAvailability>()
    .oneOf(["weekdays_only", "weekends_only", "weekdays_and_weekends"])
    .required("Choose when you work"),
  photos: Yup.array(imageFile.required()).max(MAX_WORK_PHOTOS, `Add up to ${MAX_WORK_PHOTOS} photos`).required(),
})

/** The account holder's name isn't asked for: the API gets it from the bank through Paystack */
const confirmPassword = (needed: boolean) => (needed ? Yup.string().required("Enter your password") : Yup.string())

export const payoutSchema = (needsPassword = false) => Yup.object({
  bankCode: Yup.string().required("Choose your bank"),
  accountNumber: Yup.string()
    .trim()
    .required("Account number is required")
    .matches(/^\d{10}$/, "Account number must be exactly 10 digits"),
  password: confirmPassword(needsPassword),
})

export const withdrawalSchema = (available: number, minimum: number, needsPassword = false) =>
  Yup.object({
    amount: Yup.number()
      .transform((_, original) => (original === "" ? undefined : Number(String(original).replace(/,/g, ""))))
      .typeError("Enter an amount")
      .required("Enter an amount")
      .min(minimum, `You can withdraw at least ₦${minimum.toLocaleString("en-NG")}`)
      .max(available, `You can withdraw up to ₦${available.toLocaleString("en-NG")}`),
    password: confirmPassword(needsPassword),
  })

export type IdentityFormValues = Omit<Yup.InferType<typeof identitySchema>, "document"> & { document: File | null }
export type LocationFormValues = Yup.InferType<typeof locationSchema>
/** After validating: the amounts are numbers */
export type ServicesValues = Yup.InferType<typeof servicesSchema>
export type ServicesFormValues = Omit<ServicesValues, "baseCharge" | "capCharge"> & {
  baseCharge: string
  capCharge: string
}
export type PayoutFormValues = { bankCode: string, accountNumber: string, password: string }
