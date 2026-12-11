/** Documents the API accepts (see `main/uploads.py`): browsers often send these with no type, so match the extension too */
export const DOCUMENT_UPLOAD = {
  extensions: [".pdf", ".doc", ".docx", ".odt", ".rtf"],
  accept: [
    ".pdf", ".doc", ".docx", ".odt", ".rtf",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.oasis.opendocument.text",
    "application/rtf",
    "text/rtf",
  ],
  label: "PDF, DOC, DOCX, ODT or RTF",
} as const

/** ".pdf" from "nin-slip.PDF"; "" when there's none */
export const extensionOf = (name: string) => {
  const dot = name.lastIndexOf(".")
  return dot < 0 ? "" : name.slice(dot).toLowerCase()
}

/** The file's type or extension is in an `accept` list */
export const acceptsFile = (file: File, accept: readonly string[]) =>
  (!!file.type && accept.includes(file.type)) || accept.includes(extensionOf(file.name))

export const isDocumentFile = (file: File) => (DOCUMENT_UPLOAD.extensions as readonly string[]).includes(extensionOf(file.name))

/** For a saved file's (signed) link: the extension of its path, ignoring the query string */
export const isDocumentUrl = (url: string) => {
  try {
    return (DOCUMENT_UPLOAD.extensions as readonly string[]).includes(extensionOf(new URL(url).pathname))
  } catch {
    return false
  }
}

/** "nin-slip.pdf" from a signed storage link */
export const fileNameFromUrl = (url: string) => {
  try {
    return decodeURIComponent(new URL(url).pathname.split("/").pop() ?? "") || "Document"
  } catch {
    return "Document"
  }
}
