# Coughlan Electronic Instruments pre-launch site

This branch contains the final review-candidate build of the Radial Field pre-launch landing page. It is a dependency-free static site with a small Cloudflare Worker for secure Brevo double opt-in registration.

The build is for review only. It must not be merged or deployed until the visual and functional checkpoint is explicitly approved.

## Brand fidelity

`assets/coughlan-primary-lockup-exact.png` is a byte-for-byte copy of the approved COUGHLAN exact pixel master. Do not edit, redraw, recolour, re-typeset or replace it. The website serves the labelled, downsampled WebP derivative for performance; favicon and social assets are also labelled separately.

## Local review

Serve the repository root with any static HTTP server, then open it in a browser. Run `npm test` for the registration Worker tests and `npm run validate` for the site acceptance checks.

The review build uses no external fonts, client libraries, advertising cookies or third-party imagery. Its analytics events are privacy-conscious local hooks only; nothing is sent to a third party.

## Registration integration

The browser submits to a server-side Worker, which calls Brevo’s double-opt-in API. The Worker owns the canonical consent wording/version and applies per-address and per-network production rate protection before any provider call. Required configuration names, sender authentication, controlled end-to-end test, approval steps and rollback instructions are in `review/`.

Never commit `.dev.vars`, `.env` files, API keys or production IDs.
