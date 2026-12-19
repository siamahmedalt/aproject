import config, { MAX_CHARS } from "./config.js";

/** Sends a reply to the Spring Boot API. Throws an Error with a readable message on failure. */
export async function sendReply(message) {
  const res = await fetch(`${config.apiBaseUrl}/api/replies`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: message.slice(0, MAX_CHARS) }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Server answered ${res.status}`);
  }
  return res.json();
}
