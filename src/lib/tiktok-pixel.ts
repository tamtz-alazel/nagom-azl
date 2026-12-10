import { canTrack, onConsentChange, readChoice } from "./consent";

export const TIKTOK_PIXEL_ID = "DCD95SJC77UE19KLUKF0";
export type TikTokEvent = "Contact" | "ClickButton";

type TikTokQueue = {
  load?: (pixelId: string) => void;
  page?: () => void;
  track?: (event: TikTokEvent) => void;
  grantConsent?: () => void;
  revokeConsent?: () => void;
  enableCookie?: () => void;
  disableCookie?: () => void;
};

declare global {
  interface Window {
    ttq?: TikTokQueue;
  }
}

let pixelLoaded = false;

export function tikTokEventForHref(href: string): TikTokEvent | null {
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

async function ensurePixel(): Promise<boolean> {
  if (!(await canTrack("advertising")) || !window.ttq) return false;
  if (!pixelLoaded) {
    window.ttq.load?.(TIKTOK_PIXEL_ID);
    pixelLoaded = true;
    window.ttq.page?.();
  }
  return true;
}

export function trackTikTokEvent(event: TikTokEvent) {
  void ensurePixel().then((permitted) => {
    if (permitted) window.ttq?.track?.(event);
  });
}

export function startTikTokTracking() {
  void ensurePixel();

  const onDocumentClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || !(event.target instanceof Element)) return;
    const anchor = event.target.closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const eventName = tikTokEventForHref(anchor.getAttribute("href") ?? "");
    if (eventName) trackTikTokEvent(eventName);
  };

  document.addEventListener("click", onDocumentClick, true);
  const unsubscribe = onConsentChange(() => {
    if (readChoice("advertising") === "denied") {
      window.ttq?.revokeConsent?.();
      window.ttq?.disableCookie?.();
      return;
    }
    window.ttq?.grantConsent?.();
    window.ttq?.enableCookie?.();
    void ensurePixel();
  });

  return () => {
    document.removeEventListener("click", onDocumentClick, true);
    unsubscribe();
  };
}
