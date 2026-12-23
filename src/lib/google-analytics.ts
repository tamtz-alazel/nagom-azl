import { canTrack, onConsentChange } from "./consent";
import { googleTagEventForHref } from "./google-tag";

export type GoogleAnalyticsEvent = "click_call" | "click_whatsapp";
const SCRIPT_ID = "google-analytics-4";
let destination: string | null = null;
let configured = false;

function gtag(..._args: unknown[]) {
  window.dataLayer ??= [];
  // Google expects an arguments object, shared with the existing gtag bootstrap.
  window.dataLayer.push(arguments);
}

export function googleAnalyticsEventForHref(href: string): GoogleAnalyticsEvent | null {
  const event = googleTagEventForHref(href);
  return event === "Contact" ? "click_call" : event === "ClickButton" ? "click_whatsapp" : null;
}

async function ensureGoogleAnalytics(): Promise<boolean> {
  if (!destination || !(await canTrack("analytics"))) return false;
  // Re-read the gate above on every action, including after consent withdrawal.
  if (!configured) {
    configured = true;
    gtag("set", "developer_id.dZjgwMW", true);
    gtag("config", destination, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
  }
  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(destination)}`;
    script.addEventListener("error", () => script.remove(), { once: true });
    document.head.appendChild(script);
  }
  return true;
}

export async function trackGoogleAnalyticsEvent(event: GoogleAnalyticsEvent) {
  if (!(await ensureGoogleAnalytics())) return;
  gtag("event", event, { send_to: destination, transport_type: "beacon" });
}

export function startGoogleAnalytics(measurementId: string | null) {
  destination = measurementId;
  void ensureGoogleAnalytics();
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || !(event.target instanceof Element)) return;
    const anchor = event.target.closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const name = googleAnalyticsEventForHref(anchor.getAttribute("href") ?? "");
    if (name) void trackGoogleAnalyticsEvent(name);
  };
  document.addEventListener("click", onClick, true);
  const unsubscribe = onConsentChange(() => { void ensureGoogleAnalytics(); });
  return () => {
    document.removeEventListener("click", onClick, true);
    unsubscribe();
  };
}