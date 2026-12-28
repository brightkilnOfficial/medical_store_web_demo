/**
 * Resolve the live storefront origin for the counter QR poster without hardcoding
 * any deployment URL. The server reads request headers; the client confirms with
 * `window.location.origin` (authoritative behind proxies and during local runs).
 */

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "0.0.0.0", "::1"]);
const LOCAL_SUFFIXES = [".localhost", ".local", ".test", ".invalid"];

function isLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  return (
    LOOPBACK_HOSTS.has(host) ||
    host.startsWith("127.") ||
    LOCAL_SUFFIXES.some((suffix) => host.endsWith(suffix))
  );
}

function firstHeaderValue(value: string | null): string | null {
  const first = value?.split(",")[0]?.trim();
  return first ? first : null;
}

/** Returns a clean `scheme://host[:port]` origin, or null if invalid. */
export function normalizeOrigin(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const parsed = new URL(value);
    if (
      (parsed.protocol !== "http:" && parsed.protocol !== "https:") ||
      parsed.username ||
      parsed.password ||
      !parsed.hostname
    ) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

/** Derives the origin from the incoming request headers (no hardcoded URLs). */
export function resolveRequestOrigin(headerList: Headers): string | null {
  const host = firstHeaderValue(headerList.get("x-forwarded-host")) ?? firstHeaderValue(headerList.get("host"));
  if (!host) return null;

  let hostName = "";
  try {
    hostName = new URL(`http://${host}`).hostname;
  } catch {
    return null;
  }

  const forwardedProto = firstHeaderValue(headerList.get("x-forwarded-proto"));
  const protocol =
    forwardedProto === "http" || forwardedProto === "https"
      ? forwardedProto
      : isLocalHostname(hostName)
        ? "http"
        : "https";

  return normalizeOrigin(`${protocol}://${host}`);
}

/** Builds a public URL on the live origin for a given absolute path. */
export function buildRouteUrl(origin: string | null, path: string): string | null {
  const normalized = normalizeOrigin(origin);
  if (!normalized) return null;
  const safePath = path.startsWith("/") ? path : `/${path}`;
  return `${normalized}${safePath}`;
}

/** The counter poster QR always points at the storefront homepage (`/`). */
export function buildHomepageUrl(origin: string | null): string | null {
  return buildRouteUrl(origin, "/");
}

/**
 * Only a public HTTPS hostname is safe to print for pharmacy counter use.
 * Local, loopback, preview domains, and plain HTTP are explicitly flagged.
 */
export function isCounterPrintReady(origin: string | null): boolean {
  const normalized = normalizeOrigin(origin);
  if (!normalized) return false;
  const parsed = new URL(normalized);
  return parsed.protocol === "https:" && !isLocalHostname(parsed.hostname);
}
