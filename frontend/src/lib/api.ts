/** The backend's own URL. Used for server-side fetches and local-dev image paths. */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

/**
 * Base URL for requests made from the browser. Empty means same-origin:
 * next.config.ts rewrites /api/* to the backend, so the auth cookie is set on
 * the frontend's own domain and is always sent (no cross-site cookie issues).
 */
const BROWSER_API_BASE = typeof window === "undefined" ? API_URL : "";

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function parseResponse<T>(res: Response): Promise<T> {
  if (res.status === 204) {
    return undefined as T;
  }

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const body = isJson ? await res.json() : undefined;

  if (!res.ok) {
    throw new ApiError(body?.error ?? res.statusText, res.status, body?.details);
  }

  return body as T;
}

/**
 * For Server Components rendering the public site. No cookies are sent —
 * these endpoints are all public reads.
 */
export async function publicFetch<T>(
  path: string,
  opts: { revalidate?: number } = {}
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    next: { revalidate: opts.revalidate ?? 60 },
  });
  return parseResponse<T>(res);
}

/**
 * For Client Components (the dashboard). Sends the httpOnly auth cookie
 * set by the backend so protected routes work.
 */
export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${BROWSER_API_BASE}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });
  return parseResponse<T>(res);
}

export function uploadUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  return `${API_URL}${path}`;
}
