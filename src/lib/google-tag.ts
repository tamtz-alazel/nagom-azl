import { canTrack, onConsentChange, readChoice } from "./consent";

export const GOOGLE_TAG_ID = "GTM-P5CM2562";
export const GOOGLE_TAG_URL = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`;

const SCRIPT_ID = "google-tag-manager";
let pending: Promise<boolean> | undefined;

export type GoogleTagEvent = "Contact" | "ClickButton";

declare global {
  interface Window {
    dataLayer?: ({ event: GoogleTagEvent } | IArguments)[];
  }
}

export function hasGoogleTagPermission(analytics: boolean, advertising: boolean): boolean {
  return analytics || advertising;
}

export function googleTagEventForHref(href: string): GoogleTagEvent | null {
  const normalized = href.trim().toLowerCase();
  if (normalized.startsWith("tel:")) return "Contact";
  if (
    normalized.startsWith("https://wa.me/") ||
    normalized.startsWith("https://api.whatsapp.com/") ||
    normalized.startsWith("https://web.whatsapp.com/") ||
    normalized.startsWith("whatsapp://")
  ) {
    return "ClickButton";
  }
  return null;
}

export function trackGoogleTagEvent(event: GoogleTagEvent) {
  void canTrack("advertising").then((permitted) => {
    if (!permitted) return;
    window.dataLayer ??= [];
    window.dataLayer.push({ event });
  });
}

async function ensureGoogleTag(): Promise<boolean> {
  if (pending) return pending;

  pending = (async () => {
    const [analytics, advertising] = await Promise.all([canTrack("analytics"), canTrack("advertising")]);
    if (!hasGoogleTagPermission(analytics, advertising)) return false;
    if (document.getElementById(SCRIPT_ID)) return true;

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = GOOGLE_TAG_URL;
    script.addEventListener(
      "error",
      () => {
        script.remove();
        pending = undefined;
      },
      { once: true },
    );
    document.head.appendChild(script);
    return true;
  })();

  const permitted = await pending;
  if (!permitted) pending = undefined;
  return permitted;
}

export function startGoogleTag() {
  void ensureGoogleTag();

  const onDocumentClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || !(event.target instanceof Element)) return;
    const anchor = event.target.closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const eventName = googleTagEventForHref(anchor.getAttribute("href") ?? "");
    if (eventName) trackGoogleTagEvent(eventName);
  };

  document.addEventListener("click", onDocumentClick, true);
  const unsubscribe = onConsentChange(() => {
    const analytics = readChoice("analytics") === "granted";
    const advertising = readChoice("advertising") === "granted";
    if (hasGoogleTagPermission(analytics, advertising)) void ensureGoogleTag();
  });

  return () => {
    document.removeEventListener("click", onDocumentClick, true);
    unsubscribe();
  };
}
