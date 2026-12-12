"use client"

import { useState } from "react";
import { FormikHelpers, useFormik } from "formik";
import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";

import { JoinNetwork } from "@/components/site/join-network";
import { FeatureText } from "@/components/site/feature-text";
import { SITE_CONTACT, WHATSAPP_URL } from "@/lib/site-contact";

import { ContactUsType, FieldConfig, FieldName } from "@/types/site/contact-us";
import { validationSchema } from "@/schema/validation-site";
import { useContact } from "@/hooks/site/use-contact";

const FIELDS: FieldConfig[] = [
  { name: "name", label: "Name" },
  { name: "phoneNumber", label: "Phone", type: "tel" },
];

const EMAIL_FIELD: FieldConfig = { name: "email", label: "Email", type: "email" };
const MESSAGE_FIELD: FieldConfig = { name: "message", label: "Message", type: "textarea" };

function Field({
  config,
  value,
  focused,
  error,
  touched,
  onFocus,
  onBlur,
  onChange,
}: {
  config: FieldConfig;
  value: string;
  focused: boolean;
  error?: string;
  touched?: boolean;
  onFocus: () => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  const active = focused || value.length > 0;
  const isTextarea = config.type === "textarea";
  const showError = touched && !!error;

  return (
    <div className="w-full">
      <fieldset
        className={`w-full rounded-xl border px-4 transition-colors ${
          showError
            ? "border-red-400"
            : focused
            ? "border-secondary-blue"
            : "border-slate-200"
        } ${isTextarea ? "pb-3": ""}`}
      >
        <legend
          className={`px-1 text-xs font-medium text-secondary-blue transition-all duration-150 
            ${showError ? "text-red-500": "text-secondary-blue"} 
            ${ active ? "ml-1 max-w-50 opacity-100": "ml-1 max-w-0 overflow-hidden opacity-0"
          }`}
        >
          {config.label}
        </legend>

        {isTextarea ? (
          <textarea
            name={config.name}
            value={value}
            onFocus={onFocus}
            onBlur={onBlur}
            onChange={onChange}
            placeholder={active ? "": config.label}
            rows={4}
            className="w-full resize-none bg-transparent text-sm text-black placeholder:text-black focus:outline-none"
          />
        ) : (
          <input
            name={config.name}
            type={config.type ?? "text"}
            value={value}
            onFocus={onFocus}
            onBlur={onBlur}
            onChange={onChange}
            placeholder={active ? "": config.label}
            className="w-full bg-transparent py-3 text-sm text-black placeholder:text-black focus:outline-none"
          />
        )}
      </fieldset>

      {showError && (
        <p className="mt-1 pl-1 text-xs text-red-500">{error}</p>
      )}
    </div>    
  );
}



interface ContactMethod {
  icon: LucideIcon
  title: string
  description: string
  /** The detail itself: a number, address or link */
  detail?: React.ReactNode
  iconClassName?: string
}

const linkClass = "font-medium text-secondary-blue underline decoration-dotted underline-offset-4 hover:text-secondary-orange"

const METHODS: ContactMethod[] = [
  {
    icon: Phone,
    title: "Call us",
    description: "Speak with our customer support team.",
    detail: (
      <>
        <a href={`tel:${SITE_CONTACT.phone}`} className={linkClass}>{SITE_CONTACT.phone}</a>
        <span className="mt-1 block text-primary-text">{SITE_CONTACT.hours.days}, {SITE_CONTACT.hours.time}</span>
      </>
    ),
  },
  {
    icon: MessageCircle,
    title: "Chat on WhatsApp",
    description: "Get help straight from your phone.",
    detail: <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>Start a chat</a>,
    iconClassName: "bg-[#1DA851]",
  },
  {
    icon: Mail,
    title: "Email us",
    description: "For enquiries, help and feedback.",
    detail: <a href={`mailto:${SITE_CONTACT.email}`} className={`${linkClass} break-all`}>{SITE_CONTACT.email}</a>,
  },
  {
    icon: MapPin,
    title: "Our location",
    description: "Connecting customers and skilled professionals across Nigeria.",
    detail: (
      <>
        <span className="block font-medium text-primary-text">{SITE_CONTACT.city}</span>
        <span className="block">{SITE_CONTACT.address}</span>
      </>
    ),
  },
]

/** Phone, WhatsApp, email and address, one under the other */
const ContactMethods = () => (
  <ul className="flex flex-col divide-y divide-black/8 rounded-2xl border border-black/8 px-5 shadow-[0px_4px_25px_#0000000D] sm:px-6">
    {METHODS.map(({ icon: Icon, title, description, detail, iconClassName = "bg-secondary-blue" }) => (
      <li key={title} className="flex items-start gap-4 py-5 sm:py-6">
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-primary-white ${iconClassName}`}>
          <Icon className="size-5" />
        </span>
        <div className="flex min-w-0 flex-col gap-1 text-sm text-primary-text/75">
          <FeatureText title={title} description={description} />
          {detail && <div className="mt-1">{detail}</div>}
        </div>
      </li>
    ))}
  </ul>
)

export const ContentContactIndex = () => {
  const { mutate: contactSubmit, isPending: isSavingContact } = useContact()
  const [focusedField, setFocusedField] = useState<FieldName | null>(null);

  const formik = useFormik<ContactUsType>({
    initialValues: {
      name: "",
      phoneNumber: "",
      email: "",
      message: "",
    },
    validationSchema,
    onSubmit: async (values: ContactUsType, { resetForm }: FormikHelpers<ContactUsType>) => {
      contactSubmit(values)
      resetForm();
    },
  });

  const renderField = (config: FieldConfig) => (
    <Field
      key={config.name}
      config={config}
      value={formik.values[config.name]}
      focused={focusedField === config.name}
      error={formik.errors[config.name]}
      touched={formik.touched[config.name]}
      onFocus={() => setFocusedField(config.name)}
      onBlur={(e) => {
        setFocusedField(null);
        formik.handleBlur(e);
      }}
      onChange={formik.handleChange}
    />
  );

  return (
    <section className="w-full flex flex-col items-center relative px-4 p-16 sm:px-16 xl:px-28">
      <div className="flex flex-col w-full lg:max-w-[90%] items-center bg-primary-white">
        <div className="grid w-full items-start gap-10 my-16 sm:my-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <ContactMethods />

          <div id="report" className="flex scroll-mt-24 flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h2 className="font-semibold text-2xl 425xl:text-3xl sm:text-4xl text-secondary-orange">Get in Touch</h2>
              <p className="text-sm leading-6 text-primary-text/80 425xl:text-base 425xl:leading-7">
                Whether you&rsquo;re looking for an expert, posting a custom request, managing a booking, growing your business or dealing with a problem, we&rsquo;re here to help. Send us a message and our support team will get back to you as soon as possible.
              </p>
            </div>
            <form noValidate onSubmit={formik.handleSubmit} className="flex flex-col gap-1">
              <div className="flex flex-col gap-x-4 sm:flex-row">
                {FIELDS.map(renderField)}
              </div>
              {renderField(EMAIL_FIELD)}
              {renderField(MESSAGE_FIELD)}
              <button
                type="submit"
                disabled={formik.isSubmitting || isSavingContact}
                className="mt-4 w-full rounded-lg bg-secondary-orange px-10 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit cursor-pointer"
              >
                Send message
              </button>
            </form>
          </div>
        </div>

        <JoinNetwork />
      </div>
    </section>
  )
}
