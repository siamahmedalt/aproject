/*
 * Settings you can change without touching the rest of the site.
 */
const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");

const config = {
  // The note inside the mystery gift box (up to 1,246 characters).
  // Use \n for a new line.
  giftMessage:
    "Hey you 💌\n\nThis is a placeholder. Replace this text in frontend/src/config.js with your own message.",

  // Countdown after the gift is opened, in seconds (3 minutes).
  // Add ?countdown=5 to the address to test with 5 seconds.
  countdownSeconds: Number(params.get("countdown")) || 180,

  // Where the Spring Boot API lives. Leave empty when the API serves this site
  // or when using `npm run dev` (Vite forwards /api to localhost:8080).
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "",
};

export const MAX_CHARS = 1246;
export default config;
