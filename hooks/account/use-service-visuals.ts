"use client"

import { useMemo } from "react"
import { useCategories } from "@/hooks/account/use-marketplace"
import { CATEGORY_LINKS } from "@/modules/site/categories-details/data"

export type ServiceVisual = (typeof CATEGORY_LINKS)[number]

/** Each service name's category photo (or icon), from the API's catalogue */
export const useServiceVisuals = () => {
  const { data: categories } = useCategories()
  return useMemo(() => {
    const visuals = new Map<string, ServiceVisual>()
    categories?.forEach((category) => {
      const link = CATEGORY_LINKS.find(({ name }) => name === category.name)
      if (link) category.service.forEach(({ name }) => visuals.set(name, link))
    })
    return visuals
  }, [categories])
}

