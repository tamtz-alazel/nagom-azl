import { createServerFn } from "@tanstack/react-start";

// A GA4 measurement ID is a public browser destination, not an API credential.
// Expose only the validated destination needed by the explicitly requested tag.
export const getGoogleAnalyticsDestination = createServerFn({ method: "GET" }).handler(() => {
  const destination = process.env["GOOGLE_ANALYTICS_MEASUREMENT_ID"]?.trim();
  return destination && /^G-[A-Z0-9]+$/.test(destination) ? destination : null;
});