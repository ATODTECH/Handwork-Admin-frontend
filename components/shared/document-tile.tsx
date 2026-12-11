import { FileText } from "lucide-react"
import { cn } from "cn"
import { extensionOf } from "@/lib/uploads"

interface DocumentTileProps {
  name: string
  /** Opens the document in a new tab */
  href?: string
  className?: string
}

/** A file-type tile standing in for a preview of a PDF or Word document */
const DocumentTile = ({ name, href, className }: DocumentTileProps) => {
  const body = (
    <>
      <FileText className="size-8 text-hw-secondary" strokeWidth={1.5} />
      <span className="rounded bg-white px-1.5 py-0.5 text-[11px] font-semibold text-hw-grey-700 uppercase">
        {extensionOf(name).slice(1) || "file"}
      </span>
      <span className="line-clamp-2 max-w-full text-xs break-all text-hw-grey-700">{name}</span>
    </>
  )
  const classes = cn("flex size-full flex-col items-center justify-center gap-1.5 bg-muted px-3 text-center", className)

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn(classes, "hover:bg-muted/70")}>
      {body}
    </a>
  ) : (
    <div className={classes}>{body}</div>
  )
}

export default DocumentTile
