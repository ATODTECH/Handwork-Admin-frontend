/** A message to show once the next page has loaded, for actions that end in a full page load. Client-only, per tab */
const KEY = "hw_notice"

export const pageNotice = {
  set: (message: string) => {
    try {
      window.sessionStorage.setItem(KEY, message)
    } catch {
      // Storage blocked: the page change itself still shows what happened
    }
  },
  take: () => {
    try {
      const message = window.sessionStorage.getItem(KEY)
      window.sessionStorage.removeItem(KEY)
      return message
    } catch {
      return null
    }
  },
}
