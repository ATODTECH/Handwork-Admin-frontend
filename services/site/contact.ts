import { mutationOptions } from "@tanstack/react-query"
import { siteHttp } from "@/lib/http/client"
import { mutationKeys } from "@/lib/query/keys"
import type { SiteApiResponse } from "@/types/api"
import type { ContactUsType, SubscribeType } from "@/types/site/contact-us"

const UPLOAD_TIMEOUT_MS = 120_000

export const contactService = {
  send: ({ attachments, ...fields }: ContactUsType) => {
    const body = new FormData()
    for (const [name, value] of Object.entries(fields)) body.append(name, value)
    for (const file of attachments) body.append("attachments", file)
    return siteHttp.post<SiteApiResponse>("/contact/api/", body, { timeout: UPLOAD_TIMEOUT_MS })
  },
  subscribe: (payload: SubscribeType) => siteHttp.post<SiteApiResponse>("/contact/subscribe/api/", payload),
}

export const contactMutation = () =>
  mutationOptions({
    mutationKey: mutationKeys.site.contact,
    mutationFn: contactService.send,
  })

export const subscribeMutation = () =>
  mutationOptions({
    mutationKey: mutationKeys.site.subscribe,
    mutationFn: contactService.subscribe,
  })
