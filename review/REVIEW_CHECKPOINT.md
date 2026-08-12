# Pre-launch landing page v2 — review checkpoint

**Branch:** `work-handoff/prelaunch-landing-page-v2`  
**Pull request:** draft PR #1  
**Live baseline / rollback:** `62807005663cc0cd47f906ceea8fefb2122f6733`  
**Deployment state:** not merged, not deployed

## Completed implementation

- Recognisable Coughlan dark metallic/orbital identity with the exact approved lockup.
- Verified Radial Field 0.5A8 interface as the primary hero visual, plus Field, Orbit and Spatial close-ups.
- Four visitor-initiated audio previews with play/pause, restart, labelled keyboard controls, metadata-only preloading and branded progress feedback.
- Three concise product-difference sections, factual development notes and approved founder/company copy.
- Email-only launch registration with explicit unchecked consent, UTM/source capture, honeypot and timing protections, privacy link and clear invalid/loading/success/duplicate/service-error messaging.
- Server-side Brevo double-opt-in request through a Cloudflare Worker; no secret or provider credential is present in browser code.
- Privacy, Contact and confirmation pages.
- Page title, description, canonical, Open Graph/Twitter card metadata, 1200 × 630 social image, favicons, Organization and WebSite structured data.
- Reduced-motion support, visible focus states, semantic landmarks, labels, alt text, responsive breakpoints and lazy loading for non-critical imagery.
- Deployment, DNS/sender authentication, media provenance and exact rollback documentation.

## Validation completed

- Worker unit tests: **7/7 pass**. Covered successful DOI request, invalid input, honeypot/timing rejection, origin policy, oversized body, duplicate/provider failure and incomplete configuration.
- Site acceptance validator: **pass**. Checked required files, page order, four audio previews, no autoplay attribute, metadata preloading, explicit consent, local asset references, privacy/contact links, structured data, social dimensions, event hooks and client secret boundary.
- JavaScript syntax, JSON, TOML and sitemap XML parsing: **pass**.
- Diff whitespace check and focused credential-pattern scan: **pass**.
- Audio: all four lossless masters measured **-16.0 LUFS integrated**; true peaks range from **-6.8 to -4.2 dBFS**, with no clipping.
- Static page weight before user-started audio is approximately **1.0 MB uncompressed**, including the existing 492 KB exact brand lockup; critical interface imagery is 84 KB and non-critical product images are lazy-loaded. Web audio is 576–708 KB per preview and uses metadata-only preload.
- Social card dimensions verified at **1200 × 630**. Product image and icon dimensions match their markup.

## Blocked before deployment

These items are deliberately separate from completed Checkpoint A work:

1. **Local browser evidence:** the Codex in-app browser’s admin safety check was temporarily unavailable and refused the local review URL. Desktop/mobile screenshots, live keyboard-operation confirmation and runtime performance/accessibility scores could not be captured without bypassing that control. They remain required before deployment.
2. **Product teaser:** no approved current 30–45 second footage was available. The page contains an explicit review-only slot. Replace it with approved media or remove the section before deployment.
3. **Social card approval:** the 1200 × 630 candidate is derived only from approved Coughlan and 0.5A8 assets, but it still requires owner visual approval.
4. **Live double opt-in:** the Worker and client states are tested, but no production Brevo list/template, secret, Worker route or DNS change was authorised. Complete the controlled confirmation and unsubscribe test after configuration.
5. **Sender authentication:** publish the account-generated ownership/DKIM/DMARC records and verify them in Brevo before sending. SPF treatment depends on the actual sending setup and must be reviewed rather than guessed.
6. **Cross-browser pass:** current Safari, Chrome and Firefox desktop/mobile checks remain required on the exact approved commit.

No placeholder, Worker, DNS change or static-site revision from this branch has been deployed publicly.
