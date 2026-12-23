import { afterAll, describe, expect, test } from "bun:test";
import { googleAnalyticsEventForHref, startGoogleAnalytics, trackGoogleAnalyticsEvent } from "../src/lib/google-analytics";

describe("Direct GA4 click rules", () => {
  test("telephone actions send click_call", () => {
    expect(googleAnalyticsEventForHref("tel:+966532336991")).toBe("click_call");
  });
  test("WhatsApp actions send click_whatsapp", () => {
    for (const href of ["https://wa.me/966532336991", "https://api.whatsapp.com/send", "https://web.whatsapp.com/", "whatsapp://send"]) {
      expect(googleAnalyticsEventForHref(href)).toBe("click_whatsapp");
    }
  });
  test("unrelated links do not send a contact action", () => {
    expect(googleAnalyticsEventForHref("#contact")).toBeNull();
    expect(googleAnalyticsEventForHref("https://example.com/")).toBeNull();
  });
});

describe("GA4 analytics permission", () => {
  const original = Object.fromEntries(["window", "document", "localStorage", "navigator"].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  const values = new Map();
  const scripts = new Map();
  const target = new EventTarget();
  target.dataLayer = [];
  const navigator = { globalPrivacyControl: false };
  Object.defineProperties(globalThis, {
    window: { configurable: true, value: target },
    navigator: { configurable: true, value: navigator },
    localStorage: { configurable: true, value: { getItem: key => values.get(key) ?? null } },
    document: { configurable: true, value: {
      addEventListener() {}, removeEventListener() {},
      getElementById: id => scripts.get(id),
      createElement: () => ({ addEventListener() {} }),
      head: { appendChild: script => scripts.set(script.id, script) },
    } },
  });
  const choose = choice => values.set("cookie_consent_analytics", JSON.stringify({ choice, at: Date.now() }));
  const events = () => target.dataLayer.filter(x => x[0] === "event");
  afterAll(() => {
    for (const [key, descriptor] of Object.entries(original)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  });
  test("analytics acceptance permits the named event without customer fields", async () => {
    choose("granted");
    const stop = startGoogleAnalytics("G-TESTONLY");
    await trackGoogleAnalyticsEvent("click_call");
    expect(events().map(x => x[1])).toEqual(["click_call"]);
    expect(Object.keys(events()[0][2])).toEqual(["send_to", "transport_type"]);
    stop();
  });
  test("withdrawal blocks subsequent events even after the tag loaded", async () => {
    choose("denied");
    await trackGoogleAnalyticsEvent("click_whatsapp");
    expect(events().map(x => x[1])).toEqual(["click_call"]);
  });
  test("Global Privacy Control overrides a saved acceptance", async () => {
    choose("granted");
    navigator.globalPrivacyControl = true;
    await trackGoogleAnalyticsEvent("click_whatsapp");
    expect(events().map(x => x[1])).toEqual(["click_call"]);
    navigator.globalPrivacyControl = false;
  });
  test("later acceptance sends only the new action, not blocked events", async () => {
    choose("granted");
    await trackGoogleAnalyticsEvent("click_whatsapp");
    expect(events().map(x => x[1])).toEqual(["click_call", "click_whatsapp"]);
  });
});