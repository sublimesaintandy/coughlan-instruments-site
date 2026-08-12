# Coughlan Electronic Instruments — Pre-launch Landing Page v2

**Status:** Work implementation handoff  
**Repository:** `sublimesaintandy/coughlan-instruments-site`  
**Baseline:** current deployed `main` branch  
**Scope:** public company website only

## Start condition

Begin only from the current live approved Coughlan Electronic Instruments landing-page source in this repository. Treat the deployed `main` branch as the visual and functional baseline.

Preserve the exact approved logo assets, `coughlaninstruments.com` domain, dark metallic/orbital visual identity and existing responsive presentation.

This task concerns the public company website only. **Do not alter the Radial Field application source, DSP, presets, parameter identifiers, Orbit functionality, Comfort Guard behaviour or product compatibility.**

Before changing the page, preserve a rollback point for the current live site. Work on a reviewable branch and stop at the approval checkpoint before deployment.

## Objective

Convert the present “Coming soon” holding page into a credible, high-performance pre-launch product page that:

- demonstrates that Radial Field is a real working instrument;
- lets visitors see and hear approved development material;
- explains its central differentiators;
- establishes Coughlan Electronic Instruments and founder Andrew Coughlan;
- captures permissioned launch interest while the product remains in active development.

The desired visitor journey is:

**See it → Hear it → Understand it → Believe it → Join the list**

## Required page order

1. Compact Coughlan header.
2. Radial Field hero with approved current interface image or muted short loop.
3. “First transmissions from the Field” audio-preview section.
4. Three concise product-difference statements.
5. Product demonstration video.
6. Genuine dated development notes.
7. About Coughlan Electronic Instruments.
8. Launch-list registration form.
9. Contact, privacy and legal footer.

## Hero

Use the following copy:

**FIRST INSTRUMENT · IN ACTIVE DEVELOPMENT**

# Radial Field

**Shape timbre, harmony, movement and space as one living field.**

An expressive orbital harmonic synthesiser from Coughlan Electronic Instruments.

Primary CTA: **Hear the first sounds**  
Secondary CTA: **Join the launch list**

The first CTA must scroll to the audio section. The second must scroll to the registration form.

The approved Coughlan identity should remain prominent, but the actual Radial Field interface must now become the main product visual.

## Audio section

Section title:

# First transmissions from the Field

Introductory copy:

> Hear selected sounds from the instrument while it remains in active development. Final voicing, presets and behaviour may evolve before release.

Provide three or four approved previews, ideally 20–35 seconds each, covering:

- a warm, musically inviting Classic Field sound;
- an evolving harmonic or textural sound;
- an Orbit sequence demonstrating motion;
- a spatial or cinematic sound showing the wider range of the instrument.

Each player must include:

- no autoplay;
- accessible play, pause and restart controls;
- keyboard operation;
- patch or demonstration title;
- one-line description;
- a visible **Development preview** label;
- branded orbital or circular progress feedback where practical;
- metadata-only or similarly lightweight preloading;
- matched perceived loudness and no clipping.

Only publish sounds that have passed the current control-response and Comfort Guard checks. Do not use harsh, piercing or unapproved demonstrations merely because they appear dramatic.

## Product-difference section

Use these three concise concepts, refined only where necessary for layout:

### Sound as a field

Shape tone through interconnected Field, Harmony, Terrain, Amp and Spatial dimensions rather than navigating a collection of disconnected technical modules.

### Motion that plays

Orbit brings notes, chords, modulation and field movement into a circular performance sequencer designed as part of the instrument itself.

### Visual feedback with purpose

Radial Field’s central display responds to sound, control movement and modulation. Its graphics are part of the playing experience—not decoration placed over a conventional synthesiser.

Support these statements with approved close-up imagery of the central Field display, Orbit and one other strong control page.

**Do not prominently feature the Inspiration page until its additional presets and online AI connection have reached an approved public standard. Do not currently market Radial Field as “AI-powered.”**

## Video section

Provide a manually activated 30–45 second product teaser using only the latest complete approved Radial Field build.

Suggested sequence:

1. Coughlan mark appears briefly.
2. Complete Radial Field interface is revealed.
3. A note or chord is sustained.
4. Two or three controls audibly and visibly reshape it.
5. Orbit begins moving.
6. Spatial movement or a final harmonic transformation is demonstrated.
7. End frame: **Radial Field — in development. Join the launch list.**

Requirements:

- no automatic audio;
- lightweight poster image;
- captions or equivalent accessible context;
- responsive playback;
- lazy loading;
- no obsolete interface footage.

A short muted hero loop may be added only where it does not materially harm mobile performance.

## Development notes

Add a compact section containing genuine, dated updates only. Initial examples may be used only after confirming they remain factually current:

- **August 2026 — Interface refinement:** parameter response glyphs, output monitoring and final control balancing.
- **August 2026 — Sound library expansion:** a broader factory collection spanning playable, evolving and Orbit-led sounds.
- **In development — Connected Inspiration:** exploration of an online creative connection for generating and developing musical starting points.

Include a visible “Last development update” date. Never publish fictional percentages, invented milestones or completion claims.

## Company and founder section

Use the following approved starting copy:

# About Coughlan Electronic Instruments

Coughlan Electronic Instruments is an independent electronic instrument studio founded by Andrew Coughlan. We create expressive instruments in which sound, movement and visual feedback belong to the same musical system. Radial Field is our first instrument.

Accompany this with genuine development imagery, Radial Field running on the Mac, a close-up of the design process or a later approved founder portrait. Do not use generic stock studio, keyboard or circuit-board imagery.

## Launch-list section

Public heading:

# Register your interest

Supporting heading:

## Be there when the Field opens.

Copy:

Join the Radial Field launch list for selected sound previews, development updates, beta invitations and release news.

Initial form fields:

- email address only;
- primary button text: **Join the launch list**.

Privacy line:

> Occasional messages only. Unsubscribe at any time.

After confirmation, an optional survey may request:

- operating system;
- preferred DAW or standalone use;
- beta-testing interest.

### Mailing integration

Integrate with Brevo or an approved equivalent through a secure server-side or serverless function.

Required behaviour:

- double opt-in;
- explicit marketing-consent wording;
- no pre-ticked consent controls;
- invalid, duplicate, loading, success and service-error states;
- spam protection without an intrusive CAPTCHA where practical;
- privacy-policy link;
- unsubscribe support;
- registration source and UTM attribution;
- no API key, credential or sensitive configuration exposed in client code.

Use `updates@coughlaninstruments.com` as the sender once authenticated, with `hello@coughlaninstruments.com` as the reply address.

Document the required SPF, DKIM and DMARC records; do not claim sender authentication is complete until verified.

## Footer and credibility requirements

Include:

- `hello@coughlaninstruments.com`;
- Coughlan Electronic Instruments identity;
- Privacy page;
- Contact page;
- copyright notice;
- genuine social links only after those accounts contain meaningful content.

Do not add fake testimonials, fabricated beta quotes, invented press logos, false subscriber counts or unsupported legal/company-registration claims.

## SEO, social and structured data

Add and verify:

- descriptive page title;
- meta description;
- canonical URL;
- Open Graph metadata;
- social-card metadata;
- approved 1200 × 630 social-sharing image;
- favicon and approved micro-icon variants;
- appropriate `Organization` and `WebSite` structured data.

Do not claim that an unreleased product is currently available for purchase.

## Media asset requirements

Prepare or provide slots for:

1. one full-interface hero image, ideally 2400 × 1350 or larger;
2. three approved product close-ups;
3. three or four audio excerpts, with lossless masters and compressed web versions;
4. one 30–45 second demonstration video;
5. one 1200 × 630 social-sharing image;
6. favicon and social/avatar versions of the approved micro-icon.

When an approved asset is unavailable, use an explicitly labelled internal placeholder only in development. **No placeholder may be deployed publicly.**

## Technical and quality requirements

- Preserve a rollback point for the current live site.
- Maintain desktop, tablet and mobile responsiveness.
- Preserve the approved visual restraint and premium character.
- Ensure accessible contrast, focus states, labels and media controls.
- Honour reduced-motion preferences.
- Avoid automatic audio.
- Lazy-load non-critical media.
- Optimise image, audio and video delivery.
- Avoid non-essential advertising cookies.
- Use privacy-conscious analytics for audio plays, video starts, CTA clicks and successful registrations.
- Prevent layout shift and excessive page weight.
- Test current Safari, Chrome and Firefox desktop/mobile behaviour.
- Add no unrelated pages, product concepts or synthesis features.

## Do not publish yet

Do not publish:

- an exact release date;
- unsettled pricing;
- unverified operating systems, plug-in formats or host compatibility;
- claims that the product is AI-powered;
- a countdown timer;
- automatic media playback;
- generic AI-generated synthesiser imagery;
- empty social links;
- unsupported testimonials or press endorsements.

## Implementation sequence

### Checkpoint A — publishable image, sound and registration version

Complete first:

- current approved Radial Field hero image;
- three approved audio teasers;
- concise three-part product explanation;
- company/founder section;
- working double-opt-in launch-list registration;
- contact and privacy pages;
- correct search and social-sharing metadata.

### Checkpoint B — richer media and ongoing development

Add after the next stable approved media build:

- 30–45 second teaser video;
- optional muted hero loop;
- dated development notes;
- post-confirmation beta survey;
- genuine tester comments with permission.

Do not delay Checkpoint A while waiting for Checkpoint B assets.

## Acceptance checkpoint

The work is ready for approval only when:

- [ ] the revised design remains recognisably the approved Coughlan site;
- [ ] the latest approved Radial Field interface is clearly visible;
- [ ] at least three real audio previews work on desktop and mobile;
- [ ] no audio or audible video starts automatically;
- [ ] media controls are accessible by keyboard;
- [ ] the launch-list form completes double opt-in successfully;
- [ ] invalid, duplicate and service-error states are handled clearly;
- [ ] sender-domain authentication requirements are documented and verified before campaign sending;
- [ ] all public development claims are demonstrably true;
- [ ] Privacy and Contact pages work;
- [ ] Open Graph/social preview is valid;
- [ ] no secrets are exposed in the client bundle or repository;
- [ ] no obsolete Radial Field imagery is used;
- [ ] no placeholder, invented testimonial or unsupported claim is publicly deployed;
- [ ] responsive and performance checks pass;
- [ ] a rollback route to the current live site is documented.

## Deliverables for review

Return:

1. implementation summary;
2. branch and commit references;
3. desktop and mobile screenshots;
4. media provenance list identifying the Radial Field build used;
5. launch-list integration and privacy-flow notes;
6. environment-variable names only, never secret values;
7. performance and accessibility results;
8. deployment and rollback instructions;
9. any blocked asset requirements clearly separated from completed work.

## Stop condition

**Stop at the review checkpoint. Do not deploy over the current live site until the completed checkpoint has been visually and functionally approved.**
