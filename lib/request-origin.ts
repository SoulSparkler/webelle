/** Next standalone/proxy can normalize request.url host. Match the browser's
 * Origin to the exact HTTP Host as a fallback; never trust an arbitrary
 * independently supplied origin or forwarded-host value. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin")
  if (!origin) return false
  try {
    const value = new URL(origin)
    if (value.origin !== origin || !["http:", "https:"].includes(value.protocol)) return false
    if (origin === new URL(request.url).origin) return true
    if (value.host !== request.headers.get("host")) return false
    return value.protocol === "https:" ||
      (value.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(value.hostname))
  } catch { return false }
}
