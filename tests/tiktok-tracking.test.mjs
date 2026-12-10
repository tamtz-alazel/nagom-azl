import { describe, expect, test } from "bun:test";
import { TIKTOK_PIXEL_ID, tikTokEventForHref } from "../src/lib/tiktok-pixel";

describe("TikTok contact action rules", () => {
  test("uses the supplied pixel ID", () => {
    expect(TIKTOK_PIXEL_ID).toBe("DCD95SJC77UE19KLUKF0");
  });

  test("maps telephone links to Contact", () => {
    expect(tikTokEventForHref("tel:+966532336991")).toBe("Contact");
  });

  test("maps WhatsApp links to ClickButton", () => {
    expect(tikTokEventForHref("https://wa.me/966532336991?text=test")).toBe("ClickButton");
    expect(tikTokEventForHref("https://api.whatsapp.com/send?phone=966532336991")).toBe("ClickButton");
  });

  test("does not track unrelated links as contact actions", () => {
    expect(tikTokEventForHref("#contact")).toBeNull();
    expect(tikTokEventForHref("https://example.com/")).toBeNull();
  });
});
