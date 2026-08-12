# Pre-launch landing page v2 — completed review checkpoint

**Branch:** `work-handoff/prelaunch-landing-page-v2`
**Pull request:** draft PR #1
**Live baseline / rollback:** `62807005663cc0cd47f906ceea8fefb2122f6733`
**Exact review commit:** recorded in the draft PR and final owner handoff after the evidence is committed
**Deployment state:** not merged, not deployed; no Worker route or DNS record changed

## Completed review candidate

- Recognisable Coughlan dark metallic/orbital identity with the approved lockup served through a performance-sized derivative of the preserved exact master.
- Verified Radial Field 0.5A8 interface as the primary hero visual, plus Field, Orbit and Spatial close-ups.
- Four visitor-initiated audio previews with play/pause, restart, labelled keyboard controls, metadata-only preloading and branded progress feedback.
- Three concise product-difference sections, factual development notes and approved founder/company copy.
- Email-only launch registration with explicit unchecked consent, UTM/source capture, honeypot and timing protections, privacy link and clear invalid/loading/success/duplicate/rate/service states.
- Server-side Brevo double-opt-in request through a Cloudflare Worker. The Worker owns the canonical consent wording and version, rejects stale client versions, pseudonymises rate keys and applies per-address and per-network rate limits before any provider call.
- Complete Privacy, Contact and confirmation pages. The Privacy notice identifies the controller, legal bases, rights, complaint right, transfer safeguards and retention criteria.
- Page title, description, canonical, Open Graph/Twitter card metadata, 1200 × 630 social image, favicons, Organization and WebSite structured data.
- Reduced-motion support, visible focus states, semantic landmarks, labels, alt text, responsive breakpoints, correct image proportions and lazy loading for non-critical imagery.
- The review-only video section is removed because no approved current footage was available.
- Deployment, DNS/sender authentication, controlled confirmation/unsubscribe, media provenance and exact rollback documentation.

## Approval media

| Evidence | Exact size | File |
| --- | ---: | --- |
| Desktop full page | 1440 × 6544 | `review/screenshots/final-desktop-1440x900-full.png` |
| Tablet full page | 834 × 6326 | `review/screenshots/final-tablet-834x1112-full.png` |
| Mobile full page | 390 × 8631 | `review/screenshots/final-mobile-390x844-full.png` |
| Social card | 1200 × 630 | `assets/radial-field-social-card.jpg` |

The browser screenshots use CSS-pixel viewports of 1440 × 900, 834 × 1112 and 390 × 844 at device-pixel ratio 1. Every lazy/reveal section was visited before the full-page capture. The final images were inspected from top to bottom; no placeholder video, clipped grid, horizontal overflow, blank reveal section or distorted product image remains.

## Validation and browser results

- Worker unit tests: **10/10 pass**. Coverage includes double opt-in success, validation, honeypot/timing rejection, origin policy, oversized body, duplicate/provider failure, incomplete configuration, canonical consent/version enforcement and both rate-limit paths.
- Site acceptance validator: **pass**. It includes an explicit assertion that no review-video placeholder remains and that Worker consent/rate controls are present.
- JavaScript syntax, JSON, TOML and sitemap XML parsing: **pass**.
- Diff whitespace check and focused credential/secret scan: **pass**.
- Chrome 151.0.7922.108: native desktop, DevTools responsive tablet/mobile, keyboard controls and exact-final reduced-motion emulation checked.
- Safari 26.6 on macOS 26.6.1: native desktop plus Responsive Design Mode at 834 × 1112 and 390 × 844 checked; keyboard focus reached the form consent and controls. Temporary developer-menu visibility was returned to its prior off state.
- Firefox 153.0.4: interactive desktop, keyboard play/pause and Responsive Design Mode checks completed; the exact-final page was additionally rendered with the official Firefox engine at 1440 × 900, 834 × 1112 and 390 × 844 without accepting the installed browser's onboarding terms.
- Chrome mobile Lighthouse: **99 Performance, 100 Accessibility, 100 Best Practices, 100 SEO**. Metrics: FCP 0.9 s, LCP 2.3 s, TBT 0 ms, CLS 0, Speed Index 0.9 s.
- Audio: all four lossless masters measure **-16.0 LUFS integrated**; true peaks range from **-6.8 to -4.2 dBFS**, with no clipping.
- Social card dimensions: **1200 × 630**. Product image dimensions and rendered proportions match their markup.

## Product-image currency

The 0.5A8 image source was compared with the latest approved Radial Field `main` build at `9bafb37` and the `baseline/c2-prelaunch` reference at `7d9a94d`. The visible Field, Orbit, Spatial, editor, theme, preset-browser and output-rail sources shown by the website are unchanged. Newer visible work is confined to the Inspiration session/preview workflow, which this website neither shows nor claims. The 0.5A8 imagery therefore remains visually representative of the latest approved build for all displayed product surfaces.

## Zero-blocker development and review checklist

- [x] Review-only video removed.
- [x] Desktop, tablet and mobile full-page approval evidence captured from the final page tree.
- [x] 1200 × 630 social card attached for owner review.
- [x] Privacy notice completed with factual controller identity, purposes, legal bases, rights, complaint route, transfers and bounded retention criteria.
- [x] Consent wording/version moved to server-controlled configuration and covered by tests.
- [x] Per-address and per-network Cloudflare rate protection implemented and covered by tests.
- [x] Safari, Chrome and Firefox responsive checks completed at the requested sizes.
- [x] Keyboard and reduced-motion checks completed.
- [x] 0.5A8 product-image currency confirmed against the latest approved Radial Field build.
- [x] Brevo, Worker, sender-authentication and DNS preparation documented without repository secrets.
- [x] Controlled double-opt-in, authentication, rate and unsubscribe procedure prepared with fail-closed release criteria.
- [x] Rollback target and sequence documented.
- [x] No production mutation performed.

There are **zero development or review blockers** for owner approval of this exact candidate. Two controlled release gates intentionally remain outside this checkpoint: explicit owner approval naming the exact commit, followed by the prepared live confirmation/unsubscribe test. A failed live identity, consent, authentication, suppression or rate-protection check blocks merge/static publication and triggers Worker-route rollback.

Do not merge draft PR #1, publish the static site or Worker, or change DNS until the owner explicitly approves deployment of the exact final commit recorded in the handoff.
