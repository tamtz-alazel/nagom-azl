import { canTrack, onConsentChange, readChoice } from "./consent";

export const GOOGLE_TAG_ID = "GTM-P5CM2562";
export const GOOGLE_TAG_URL = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`;

const SCRIPT_ID = "google-tag-manager";
let pending: Promise<boolean> | undefined;

export function hasGoogleTagPermission(analytics: boolean, advertising: boolean): boolean {
  return analytics || advertising;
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

  return onConsentChange(() => {
    const analytics = readChoice("analytics") === "granted";
    const advertising = readChoice("advertising") === "granted";
    if (hasGoogleTagPermission(analytics, advertising)) void ensureGoogleTag();
  });
}
