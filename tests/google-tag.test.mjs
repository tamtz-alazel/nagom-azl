import { describe, expect, test } from "bun:test";
import { GOOGLE_TAG_ID, GOOGLE_TAG_URL, googleTagEventForHref, hasGoogleTagPermission } from "../src/lib/google-tag";

describe("Google Tag installation rules", () => {
  test("uses the supplied container in the head script URL", () => {
    expect(GOOGLE_TAG_ID).toBe("GTM-P5CM2562");
    expect(GOOGLE_TAG_URL).toBe("https://www.googletagmanager.com/gtm.js?id=GTM-P5CM2562");
  });

  test("stays blocked when neither measurement purpose is permitted", () => {
    expect(hasGoogleTagPermission(false, false)).toBe(false);
  });

  test("loads when an enabled container purpose is permitted", () => {
    expect(hasGoogleTagPermission(true, false)).toBe(true);
    expect(hasGoogleTagPermission(false, true)).toBe(true);
    expect(hasGoogleTagPermission(true, true)).toBe(true);
  });

  test("maps telephone links to Contact", () => {
    expect(googleTagEventForHref("tel:+966532336991")).toBe("Contact");
  });

  test("maps WhatsApp links to ClickButton", () => {
    expect(googleTagEventForHref("https://wa.me/966532336991?text=test")).toBe("ClickButton");
    expect(googleTagEventForHref("https://api.whatsapp.com/send?phone=966532336991")).toBe("ClickButton");
    expect(googleTagEventForHref("https://web.whatsapp.com/")).toBe("ClickButton");
    expect(googleTagEventForHref("whatsapp://send?phone=966532336991")).toBe("ClickButton");
  });

  test("does not map unrelated links to contact events", () => {
    expect(googleTagEventForHref("#contact")).toBeNull();
    expect(googleTagEventForHref("https://example.com/")).toBeNull();
  });
});
