# AZHYRO — Development Roadmap

Complete and verify each milestone before moving on. Do not ship video controls before the underlying renderer and media rights are ready.

## Phase 0 — Stabilise current application (now)
- [ ] Confirm production deployment and inspect build logs.
- [ ] Run a clean install, lint/type-check and production build.
- [ ] Test homepage, guided questionnaire, full-form mode and answer persistence.
- [ ] Test recap generation with empty, sparse and detailed answers.
- [ ] Fix slide ordering/selection and hidden-slide edge cases.
- [ ] Fix text clipping and test all five themes.
- [ ] Verify PNG export dimensions, font loading and batch failure handling.
- [ ] Add automated tests for story engine and critical user journey.
- [ ] Update dependency versions safely, including moving off vulnerable Next.js 14.2.15 after compatibility/build verification.
**Exit gate:** current guest-to-PNG journey works reliably on Android Chrome and desktop.

## Phase 1 — Media and scene foundation
- [ ] Define canonical typed StoryProject, Scene, MediaAsset, AudioCue and RenderSettings models.
- [ ] Separate story content from visual scene selection and renderer-specific code.
- [ ] Build a curated, licensed photographic environment catalogue with rights metadata.
- [ ] Define image/video asset optimisation, responsive variants and caching.
- [ ] Add scene matching rules that never infer personal facts.
- [ ] Implement static photographic scene backgrounds and readable text overlays first.
- [ ] Add subtle camera motion and reduced-motion fallback.
- [ ] Add optional optimised living-environment loops after performance testing.
**Exit gate:** scene model renders consistently in preview and PNG without heavy media on mobile.

## Phase 2 — Canonical motion preview
- [ ] Define transition and animation presets: cinematic and energetic.
- [ ] Add per-slide duration and transition metadata.
- [ ] Add a timeline/sequence preview using the canonical scene model.
- [ ] Support 9:16, 1:1 and 16:9 layout adaptation.
- [ ] Add captions/subtitle layer model and safe-area rules.
- [ ] Add simple editor controls and preview playback.
- [ ] Respect reduced motion and device performance.
**Exit gate:** deterministic animated preview with no timing/layout drift.

## Phase 3 — Audio studio
- [ ] Define supported upload formats, duration and size limits.
- [ ] Add user audio upload, trim and preview.
- [ ] Create a licensed built-in track catalogue with explicit permitted use.
- [ ] Support one main track and optional chapter-specific cues.
- [x] Add main-track volume and fade-in/fade-out values to the experimental MP4 export.\n- [ ] Add chapter-track mixing and narration ducking.
- [ ] Add beat detection for automatic sync.
- [ ] Add manual beat markers and transition timing in advanced editor.
- [ ] Validate audio timing against rendered preview.
**Exit gate:** audio remains in sync, fades correctly and respects licence/usage restrictions.

## Phase 4 — Advanced editor
- [ ] Simple editor as default; advanced timeline on demand.
- [ ] Edit/reorder scenes, durations, transitions and text animations.
- [ ] Full-screen photo and collage layouts.
- [ ] Photo crop, pan, zoom and focal point controls.
- [ ] Background scene replacement and apply-to-all option.
- [ ] Undo/redo, autosave and crash recovery.
**Exit gate:** editor state round-trips to preview and render without losing edits.

## Phase 5 — Reliable MP4 rendering
- [ ] Evaluate server-side/managed render infrastructure and cost per export.
- [ ] Choose render worker/pipeline only after a prototype and mobile/scale cost test.
- [ ] Implement queued render jobs, progress, cancellation, retries and cleanup.
- [ ] Render MP4 at 1080p/30 FPS for standard; lighter preview rendition.
- [ ] Support 9:16, 1:1 and 16:9.
- [ ] Verify audio/video sync, fonts, transitions, scene assets and output file integrity.
- [ ] Keep PNG export available as fallback.
**Exit gate:** generated MP4 plays correctly on Android, iOS and desktop and is downloadable/shareable.

## Phase 6 — Optional AI narration
- [ ] Select provider based on supported languages/voices, consent, retention, price and latency.
- [ ] Keep narration off by default.
- [ ] Provide cinematic, friendly, energetic, emotional and playful voice styles where supported.
- [ ] Generate scripts only from user-provided facts; allow edits before synthesis.
- [ ] Add voice preview, chapter controls, speed and volume.
- [ ] Mix narration and music with ducking and level controls.
- [ ] Disclose generated audio and document data handling.
**Exit gate:** narration is accurate, user-controlled and mixed clearly with music.

## Phase 7 — Privacy, release and launch
- [ ] Decide if cloud storage is needed; guest/local creation remains available.
- [ ] Validate all uploaded media, access and retention.
- [ ] Implement opt-in private cloud history/sharing only if justified.
- [ ] Test deletion, revocation and server-side permissions.
- [ ] Run unit, integration and end-to-end tests.
- [ ] Test low-end Android, slow networks, reduced motion and interrupted exports.
- [ ] Verify custom domain and social metadata.
- [ ] Launch only after quality, privacy, rights and cost gates pass.

## Future editions
- Friendship Wrapped
- Relationship Wrapped
- Birthday Stories
- Graduation Wrapped
- Creator Wrapped
- Business Wrapped
- Travel Memories
- Family Memories

## Engineering rules
- Do not expose incomplete video/music/narration controls in production.
- Do not bundle unlicensed commercial music or stock footage.
- Never trust client-side payment state or privileged secrets.
- Avoid making 4K or premium export promises until actual rendering cost and delivery are measured.
- Keep the deterministic story engine independent from AI narration and rendering providers.
