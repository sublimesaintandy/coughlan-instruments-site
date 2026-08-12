# Media provenance

## Approved source bundle

All Radial Field product imagery, application icon artwork and audio source renders in this review derive from **Radial Field 0.5A8 — Candidate B v1.3**, handed off on 10 August 2026 as an implemented and verified clean production bundle.

The source handoff reports a clean Release build, production launch and signing checks, all current output/realtime/Spatial/Orbit/compatibility/bundle tests passing, and no functional changes from the preceding verified handoff. The single legacy neutral-equivalence mismatch is explicitly documented as pre-existing and unrelated to the Candidate B integration.

The newer RF-009C2A preview audio was deliberately excluded because its own evidence marks it as awaiting human review. No stock or AI-generated synthesiser imagery is used.

## Images

- `radial-field-hero.webp` is a web-optimised derivative of `Radial_Field_0.5A8_1320x850_KEYS_FIELD_HiDPI2x.png` (source SHA-256 `c9c501acdb57d8e692585a47fbee0c0390b2894132b005e078302e31e4a4aa69`).
- `field-display-closeup.webp` is a crop of the same verified Field view.
- `orbit-closeup.webp` is a crop of `Radial_Field_0.5A8_1536x1024_ORBIT_FIELD.png` (source SHA-256 `b878bcf75549adfcb92ed03cf334a6d911b3ab65e780da00e72dda845902ce9d`).
- `spatial-closeup.webp` is a crop of `Radial_Field_0.5A8_1536x1024_KEYS_SPATIAL.png` (source SHA-256 `c44eab4a42ac30d3224df4bf201e8b096d5ba58bae8ec935208bf313b1ee6b5b`).
- `radial-field-icon-512.png` is byte-identical to the approved 512 px Candidate B reference (SHA-256 `f991a8b33cb96be5a55c79266d37f07411057e831025668b18cf9ddc5af498a1`). The 192 px variant is derived from it.
- `radial-field-social-card.jpg` is a 1200 × 630 review candidate composed only from the approved Coughlan lockup and verified 0.5A8 interface. It requires explicit visual approval before deployment.

## Audio source selection

Every source WAV is a deterministic 48 kHz stereo render from the shared C++ engine. The source documentation states that the core demonstrations use no samples, impulse responses or recorded oscillators. Harmonic selections are from the documented Comfort Guard demonstration bank. Orbit selections use the Checkpoint 3b active/acceptance renders and their bounded-output evidence.

- **Classic Field transmission:** `Magnetic_Bloom.wav`, `Quiet_Singularity.wav`, `Glass_Organism.wav`.
- **Harmonic Field transmission:** `Lydian_Bloom.wav`, `Pentatonic_Halo.wav`, `Choral_Degrees.wav`.
- **Orbit motion transmission:** Checkpoint 3b `CHORD`, `NOTE` and `FIELD_VECTOR` acceptance WAVs.
- **Terrain and spatial transmission:** `Velvet_Ridges.wav`, `Crystal_Current.wav`, `Terrain_Choir.wav`.

The excerpts were concatenated without overlap, rendered as 48 kHz stereo PCM16 lossless masters, level-matched to -16.0 LUFS integrated, and encoded as 192 kbps MP3 for the website. Measured master peaks remain between -6.8 and -4.2 dBFS, with no clipping.

| Master | Duration | Integrated | True peak | SHA-256 |
|---|---:|---:|---:|---|
| `classic-field-transmission-master.wav` | 30 s | -16.0 LUFS | -4.2 dBFS | `928993545822459e54eb038a54cb4f2746b0eb85a8b7afcf077ba1fbe1007a14` |
| `harmonic-field-transmission-master.wav` | 30 s | -16.0 LUFS | -4.9 dBFS | `5b76bfde383cf93223e5ed72c8a49212cac4162503b12e214ab30bea68c0ae49` |
| `orbit-motion-transmission-master.wav` | 24 s | -16.0 LUFS | -6.8 dBFS | `2d081f82aa449c7293b97cae4b0df51636bbacdae316a2a6cacdb40e022accd8` |
| `terrain-spatial-transmission-master.wav` | 30 s | -16.0 LUFS | -5.5 dBFS | `9e482b474d7d13c570e64d9ae5e812718eab8143c87e76d91d4ae3214f32970a` |

## Product-image currency check

The final review compared the 0.5A8 image source against the latest approved Radial Field `main` build at commit `9bafb37`. Since the `baseline/c2-prelaunch` reference (`7d9a94d`), the product's visible changes are confined to the Inspiration session/preview workflow and its processor support. The website-visible Field, Orbit, Spatial, editor, theme, preset-browser and output-rail sources are unchanged. The site does not show or promote the Inspiration page, so the 0.5A8 Field, Orbit and Spatial imagery remains visually representative of the latest approved build for every product surface shown here.

## Video decision

No approved current 30–45 second product teaser was available. The earlier review-only video slot has therefore been removed completely. Checkpoint A does not depend on this Checkpoint B asset, and no video placeholder or obsolete footage remains in the public page.
