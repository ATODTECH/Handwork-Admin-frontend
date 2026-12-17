import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type InternalAxiosRequestConfig } from "axios"
import { sessionLock, type SessionScope } from "@/lib/auth/idle"
import { accountTokens, session, type TokenStore } from "@/lib/auth/session"
import { env } from "@/lib/env"
import { ACCOUNT_ROUTES, ROUTES } from "@/lib/routes"
import { ApiError, toApiError } from "./errors"

declare module "axios" {
  interface AxiosRequestConfig {
    /** Don't attach the JWT or try to refresh it (e.g. the sign-in request itself) */
    skipAuth?: boolean
    /** Internal: set once a request has been retried after a token refresh */
    _retried?: boolean
  }
}

const DEFAULT_TIMEOUT_MS = 30_000
const REFRESH_PATH = "/api/token/refresh/"
const REVOKE_PATH = "/api/token/blacklist/"

const baseConfig = {
  timeout: DEFAULT_TIMEOUT_MS,
  headers: { Accept: "application/json" },
} satisfies AxiosRequestConfig

const isBrowser = typeof window !== "undefined"

/**
 * The API's response middleware wraps every DRF body as `{ status, message, data }`.
 * Return the inner `data` so callers get the payload the endpoint actually describes.
 */
const unwrapEnvelope = (body: unknown) =>
  typeof body === "object" && body !== null && "data" in body && typeof (body as { status?: unknown }).status === "boolean"
    ? (body as { data: unknown }).data
    : body

// ---------------------------------------------------------------------------
// JWT clients — bearer auth with transparent, single-flight token refresh
// ---------------------------------------------------------------------------

const createAuthClient = (tokens: TokenStore, loginRoute: string, scope: SessionScope) => {
  const client = axios.create({ ...baseConfig, baseURL: env.apiBaseUrl })

  client.interceptors.request.use((config) => {
    // Locked by the idle timeout: nothing goes out until the person signs back in
    if (!config.skipAuth && sessionLock.isLocked(scope)) throw new ApiError("Your session is locked.", { status: 401 })
    if (!config.skipAuth && isBrowser) {
      const token = tokens.getAccessToken()
      if (token) config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  // Shared by every request that hits a 401 while a refresh is already running
  let refreshing: Promise<string> | null = null

  const refreshAccessToken = () => {
    refreshing ??= (async () => {
      const refresh = tokens.getRefreshToken()
      if (!refresh) throw new Error("No refresh token")
      // Bare axios call: must not go through these interceptors
      const { data } = await axios.post(`${env.apiBaseUrl}${REFRESH_PATH}`, { refresh }, baseConfig)
      const { access, refresh: rotated } = unwrapEnvelope(data) as { access?: string; refresh?: string }
      if (!access) throw new Error("Refresh returned no access token")
      // The API hands out a new refresh token on every refresh
      if (rotated) tokens.save({ access, refresh: rotated })
      else tokens.setAccessToken(access)
      return access
    })().finally(() => {
      refreshing = null
    })
    return refreshing
  }

  const endSession = () => {
    // The lock screen is already up: it signs the person back in without leaving the page
    if (sessionLock.isLocked(scope)) return
    tokens.clear()
    if (isBrowser && window.location.pathname !== loginRoute) {
      const next = encodeURIComponent(window.location.pathname + window.location.search)
      // Full reload on purpose: drops every cached query belonging to the expired session
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign(`${loginRoute}?next=${next}`)
    }
  }

  client.interceptors.response.use(
    (response: AxiosResponse) => {
      response.data = unwrapEnvelope(response.data)
      return response
    },
    async (error) => {
      const config = error?.config as InternalAxiosRequestConfig | undefined
      const canRefresh = isBrowser && error?.response?.status === 401 && config && !config.skipAuth && !config._retried

      if (canRefresh) {
        try {
          const access = await refreshAccessToken()
          config._retried = true
          config.headers.Authorization = `Bearer ${access}`
          return client(config)
        } catch {
          endSession()
        }
      }
      return Promise.reject(toApiError(error))
    },
  )

  return client
}

/** Admin staff API */
export const apiClient = createAuthClient(session, ROUTES.login, "admin")

/** Customer/artisan API */
export const accountClient = createAuthClient(accountTokens, ACCOUNT_ROUTES.login, "account")

/**
 * Sign-out: asks the API to revoke the refresh token so a copy of it can't start a new session.
 * Best effort, and it never rejects: wait for it only when the page is about to be replaced.
 */
export const revokeRefreshToken = async (tokens: TokenStore) => {
  const refresh = tokens.getRefreshToken()
  if (refresh) await axios.post(`${env.apiBaseUrl}${REVOKE_PATH}`, { refresh }, { ...baseConfig, timeout: 5_000 }).catch(() => undefined)
}

// ---------------------------------------------------------------------------
// Public site API (`/v2`): the contact and newsletter forms. Public and rate-limited by the API, so no key or
// cookie: sending cookies made the browser reject the API's `Access-Control-Allow-Origin: *` answer.
// ---------------------------------------------------------------------------

export const siteClient = axios.create({
  ...baseConfig,
  baseURL: `${env.apiBaseUrl}/v2`,
})

siteClient.interceptors.response.use(undefined, (error) => Promise.reject(toApiError(error)))

// ---------------------------------------------------------------------------
// Typed helpers that resolve to the response body
// ---------------------------------------------------------------------------

const createHttp = (instance: AxiosInstance) => ({
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    instance.get<T>(url, config).then((res) => res.data),
  post: <T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) =>
    instance.post<T>(url, body, config).then((res) => res.data),
  put: <T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) =>
    instance.put<T>(url, body, config).then((res) => res.data),
  patch: <T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) =>
    instance.patch<T>(url, body, config).then((res) => res.data),
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    instance.delete<T>(url, config).then((res) => res.data),
})

/** Admin API (JWT, unwrapped) */
export const http = createHttp(apiClient)
/** Customer/artisan API (JWT, unwrapped) */
export const accountHttp = createHttp(accountClient)
/** Public site API (`/v2`, site key) */
export const siteHttp = createHttp(siteClient)
