import Image from "next/image"
import type { StaticImageData } from "next/image"
import type { LucideIcon } from "lucide-react"
import { cn } from "cn"

interface CategoryVisualProps {
  image?: StaticImageData
  icon: LucideIcon
  sizes: string
  /** Classes for the photo, e.g. a hover zoom */
  imageClassName?: string
  iconClassName?: string
  /** `eager` when the photo is in view as the page opens */
  loading?: "eager" | "lazy"
}

/** A category's photo filling its parent, or its icon on a brand tile when it has no photo. The parent must be `relative` */
const CategoryVisual = ({ image, icon: Icon, sizes, imageClassName, iconClassName, loading }: CategoryVisualProps) =>
  image ? (
    <Image src={image} alt="" fill sizes={sizes} loading={loading} className={cn("object-cover", imageClassName)} />
  ) : (
    <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-[#FEF1ED] via-[#FDE3D9] to-[#EFF5FF]">
      <Icon className={cn("size-1/3 max-h-24 max-w-24 text-hw-primary/70", iconClassName)} strokeWidth={1.5} />
    </span>
  )

export default CategoryVisual
