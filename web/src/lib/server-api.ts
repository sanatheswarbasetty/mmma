import "server-only";

/**
 * Server-side API client for Next.js Server Components and server utilities.
 * Uses the private backend URL directly and never exposes it to browser JS.
 */
export async function getServerApiJson<T>(path: string): Promise<T> {
  const backendOrigin = (
    process.env.API_INTERNAL_URL ?? "http://localhost:8080"
  ).replace(/\/+$/, "");
  const normalizedPath = path.replace(/^\/+/, "");

  const response = await fetch(`${backendOrigin}/api/${normalizedPath}`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Backend request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}
