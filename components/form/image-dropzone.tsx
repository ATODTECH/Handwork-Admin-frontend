"use client"

import { useEffect, useId, useRef, useState } from "react"
import { ImagePlus, X } from "lucide-react"
import { cn } from "cn"
import DocumentTile from "@/components/shared/document-tile"
import { Button } from "@/components/ui/button"
import { acceptsFile, isDocumentFile, isDocumentUrl } from "@/lib/uploads"
import FieldFrame, { fieldErrorId, isFieldInvalid, type FieldFrameProps } from "./field-frame"

/** A photo that's already saved */
export interface ExistingImage {
  key: string
  url: string
  label: string
}

interface ImageDropzoneProps extends Omit<FieldFrameProps, "className"> {
  files: File[]
  onFilesChange: (files: File[]) => void
  /** Saved photos shown alongside new ones; they count towards `maxFiles` */
  existing?: ExistingImage[]
  onRemoveExisting?: (key: string) => void
  /** Called when the user first interacts, so the form can mark the field touched */
  onTouch?: () => void
  /** 1 = a single image that gets replaced */
  maxFiles?: number
  accept: readonly string[]
  maxBytes: number
  /** e.g. "JPG, PNG or WEBP, up to 5MB" */
  hint: string
  /** What one file is called in messages, e.g. "Replace image"; "file" when documents are allowed */
  noun?: string
  disabled?: boolean
}

interface ImageTileProps {
  url?: string
  label: string
  /** A PDF or Word file: shown as a file tile instead of a picture */
  document?: boolean
  onRemove: () => void
  disabled?: boolean
}

const ImageTile = ({ url, label, document, onRemove, disabled }: ImageTileProps) => (
  <li className="group relative aspect-4/3 overflow-hidden rounded-xl border border-hw-border bg-muted">
    {document ? (
      <DocumentTile name={label} href={url} />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element -- a local blob or an upload of any size, nothing for next/image to optimise
      url && <img src={url} alt={label} className="size-full object-cover" />
    )}
    {!document && <span className="absolute inset-x-0 bottom-0 truncate bg-linear-to-t from-black/60 to-transparent px-2.5 pt-6 pb-1.5 text-xs text-white">
      {label}
    </span>}
    <Button
      type="button"
      variant="secondary"
      size="icon-xs"
      onClick={onRemove}
      disabled={disabled}
      aria-label={`Remove ${label}`}
      className="absolute top-2 right-2 rounded-full shadow-sm"
    >
      <X />
    </Button>
  </li>
)

/** A local preview for a picked file; the object URL is released when it unmounts. Documents get a file tile. */
const FilePreview = ({ file, onRemove, disabled }: { file: File, onRemove: () => void, disabled?: boolean }) => {
  const [url, setUrl] = useState<string>()
  const document = isDocumentFile(file)

  useEffect(() => {
    if (document) return
    const objectUrl = URL.createObjectURL(file)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL must be created and revoked with the effect
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file, document])

  return <ImageTile url={url} label={file.name} document={document} onRemove={onRemove} disabled={disabled} />
}

/** Click-or-drop picker for images (and documents, when `accept` lists them) with previews, type/size checks and a file limit. */
const ImageDropzone = ({
  name,
  label,
  description,
  error,
  touched,
  files,
  onFilesChange,
  existing = [],
  onRemoveExisting,
  onTouch,
  maxFiles = 1,
  accept,
  maxBytes,
  hint,
  noun = "image",
  disabled,
}: ImageDropzoneProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const hintId = useId()
  const [dragging, setDragging] = useState(false)
  const [rejection, setRejection] = useState<string | null>(null)
  const single = maxFiles === 1
  const count = existing.length + files.length
  const canAdd = single || count < maxFiles
  const showError = isFieldInvalid({ error, touched }) && !rejection

  const addFiles = (picked: FileList | null) => {
    onTouch?.()
    if (!picked?.length) return
    const all = Array.from(picked)
    const valid = all.filter((file) => acceptsFile(file, accept) && file.size <= maxBytes)
    const room = single ? 1 : maxFiles - count
    const accepted = valid.slice(0, room)

    if (valid.length < all.length) setRejection(`Some files were skipped. Use ${hint}.`)
    else if (valid.length > room) setRejection(`You can add up to ${maxFiles} ${noun}s.`)
    else setRejection(null)

    if (accepted.length) onFilesChange(single ? accepted : [...files, ...accepted])
  }

  const removeAt = (index: number) => {
    setRejection(null)
    onFilesChange(files.filter((_, i) => i !== index))
  }

  return (
    <FieldFrame name={name} label={label} description={description} error={rejection ?? error} touched={touched || !!rejection}>
      <input
        ref={inputRef}
        id={name}
        name={name}
        type="file"
        accept={accept.join(",")}
        multiple={!single}
        disabled={disabled}
        className="sr-only"
        aria-describedby={showError || rejection ? fieldErrorId(name) : hintId}
        aria-invalid={showError}
        onChange={(event) => {
          addFiles(event.target.files)
          // Allow picking the same file again after removing it
          event.target.value = ""
        }}
      />

      {count > 0 && (
        <ul className={cn("grid gap-3", single ? "max-w-sm grid-cols-1" : "grid-cols-2 sm:grid-cols-3")}>
          {existing.map(({ key, url, label: photoLabel }) => (
            <ImageTile key={key} url={url} label={photoLabel} document={isDocumentUrl(url)} onRemove={() => onRemoveExisting?.(key)} disabled={disabled} />
          ))}
          {files.map((file, index) => (
            <FilePreview key={`${file.name}-${file.lastModified}-${index}`} file={file} onRemove={() => removeAt(index)} disabled={disabled} />
          ))}
        </ul>
      )}

      {canAdd && (
        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault()
            setDragging(false)
            if (!disabled) addFiles(event.dataTransfer.files)
          }}
          className={cn(
            "flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-hw-grey-200 bg-hw-grey-200/15 px-4 py-6 text-center transition-colors outline-none",
            "hover:border-hw-secondary/40 hover:bg-secondary/40 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
            dragging && "border-hw-secondary bg-secondary",
            (showError || rejection) && "border-destructive",
          )}
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-white text-hw-secondary shadow-xs">
            <ImagePlus className="size-5" />
          </span>
          <span className="text-sm text-hw-grey-700">
            <span className="font-medium text-hw-primary">{single && files.length ? `Replace ${noun}` : "Click to upload"}</span> or drag and drop
          </span>
          <span id={hintId} className="text-xs text-hw-grey-500">
            {hint}
            {!single && ` · ${count}/${maxFiles} added`}
          </span>
        </button>
      )}
    </FieldFrame>
  )
}

export default ImageDropzone
