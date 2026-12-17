export type ApiDataRes = 'success'|'error'
export type FieldName = "name" | "phoneNumber" | "email" | "message";

export interface FieldConfig {
  name: FieldName;
  label: string;
  placeholder: string;
  autoComplete?: string;
  type?: "text" | "email" | "tel" | "textarea";
}

export interface ContactUsType {
  name: string,
  phoneNumber: string,
  email: string,
  message: string,
  /** Optional photos and documents */
  attachments: File[],
}

export interface SubscribeType {
  email: string
}