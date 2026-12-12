import type { NextConfig } from "next";

// Security headers (SEC-05). The Content-Security-Policy is built from the known dependencies:
// - our own API, over HTTPS and (for chat) WebSocket
// - Paystack's inline pop-up script and its checkout iframe
// - uploaded images served from DigitalOcean Spaces
// Fonts (Poppins) are self-hosted by next/font, so no external font origin is needed.
const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/+$/, "")
let apiOrigin = ""
let wsOrigin = ""
try {
  if (apiBase) {
    const url = new URL(apiBase)
    apiOrigin = url.origin
    wsOrigin = `${url.protocol === "https:" ? "wss:" : "ws:"}//${url.host}`
  }
} catch {
  // Leave the origins empty; 'self' still applies
}

const connectSrc = ["'self'", apiOrigin, wsOrigin, "https://api.paystack.co"].filter(Boolean).join(" ")

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data: blob: https://*.digitaloceanspaces.com",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline' https://js.paystack.co",
  "frame-src https://checkout.paystack.com https://*.paystack.co",
  `connect-src ${connectSrc}`,
  "upgrade-insecure-requests",
].join("; ")

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
]

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/admin", destination: "/admin/dashboard/overview", permanent: false },
      { source: "/admin/dashboard", destination: "/admin/dashboard/overview", permanent: false },
    ]
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },
};

export default nextConfig;
