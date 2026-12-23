# GitHub Pages deployment

- [x] Configure static output and the /nagom-azl/ base without changing Lovable hosting.
- [x] Add the main-branch GitHub Pages workflow and setup instructions.
- [x] Verify configuration and the existing page, then save changes.

The first hosted deployment requires the repository owner to select GitHub Actions in Settings → Pages; remote execution cannot be verified from this project session.

# TikTok measurement

- [x] Install the supplied pixel at the root head with regional consent and Global Privacy Control gates.
- [x] Track every phone-link click as Contact and every WhatsApp action as ClickButton, including the validated quote form.
- [x] Add the privacy notice and verify permitted network sends and blocked paths in the browser.
- [ ] Confirm event receipt inside TikTok Ads Manager; browser network evidence cannot verify provider receipt or attribution.

# Google Tag installation

- [x] Add the supplied GTM-P5CM2562 bootstrap to the shared head without changing TikTok Pixel.
- [x] Load the Google tag only where analytics or advertising measurement is permitted.
- [x] Verify Google and TikTok together in the browser, including regional and Global Privacy Control blocking.
- [x] Push Contact and ClickButton to dataLayer for phone and WhatsApp actions, including the validated quote form.
- [x] Verify permitted event pushes and advertising-consent blocking without changing TikTok.

Google container contents and receipt in Google's tools have not been verified. The updated site still requires publishing.

# Direct Google Analytics 4

- [x] Use the saved measurement destination for direct gtag.js on the shared root, preserving TikTok and GTM.
- [x] Wire click_call and click_whatsapp, including the valid WhatsApp form, to analytics consent.
- [x] Verify browser actions, consent blocking, withdrawal and existing tracking regression tests.
- [ ] Confirm receipt in GA4; requires access to the user's Google Analytics reports.

GitHub Pages requires the same named Actions secret in the repository; Lovable's saved secret is not automatically shared.
