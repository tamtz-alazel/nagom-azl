import { describe, expect, test } from "bun:test";
import { GOOGLE_TAG_ID, GOOGLE_TAG_URL, hasGoogleTagPermission } from "../src/lib/google-tag";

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
});
