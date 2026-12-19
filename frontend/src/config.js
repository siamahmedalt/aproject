/*
 * Settings you can change without touching the rest of the site.
 */
const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");

const config = {
  // The note inside the gift box (up to 1,246 characters). Use \n for a new line.
  giftMessage:
    "My dearest Bou 💌\n\nThis is a placeholder. Replace this text in frontend/src/config.js with your own message.",

  // How long the letter stays open before the website says goodbye, in seconds.
  // Add ?countdown=5 to the address to test with 5 seconds.
  letterSeconds: Number(params.get("countdown")) || 60,

  // Where the Spring Boot API lives. Leave empty when the API serves this site
  // or when using `npm run dev` (Vite forwards /api to localhost:8123).
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "",
};

export const MAX_CHARS = 1246;
export default config;
