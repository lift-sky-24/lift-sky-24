// Tiny key-value store on top of Upstash Redis (REST API, no extra npm package).
// Add the free "Upstash Redis" integration in Vercel (Storage tab) and it sets these variables for you.
// If they are missing the site still works: it simply shows the built-in sample content and the admin panel is read-only.

const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";

export const storeReady = Boolean(url && token);

const headers = { Authorization: `Bearer ${token}` };

/** Read a JSON value. `fresh: true` skips the cache (admin screens); otherwise the page cache is used. */
export async function getJson(key, { fresh = false } = {}) {
  if (!storeReady) return null;
  try {
    const res = await fetch(`${url}/get/${encodeURIComponent(key)}`, {
      headers,
      ...(fresh ? { cache: "no-store" } : { next: { revalidate: 300 } }),
    });
    if (!res.ok) return null;
    const { result } = await res.json();
    return result ? JSON.parse(result) : null;
  } catch {
    return null;
  }
}

/** Save a JSON value. Throws when the store is not configured or the request fails. */
export async function setJson(key, value) {
  if (!storeReady) throw new Error("Database is not connected");
  const res = await fetch(`${url}/set/${encodeURIComponent(key)}`, {
    method: "POST",
    headers,
    body: JSON.stringify(value),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Database error ${res.status}`);
}
