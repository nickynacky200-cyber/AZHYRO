# AZHYRO — Product Specification

**Tagline:** Every year leaves a story.  
**Product owner:** Nexxo Tech  
**Flagship:** Personal Wrapped 2026  
**Target launch:** December 30, 2026 (ambitious target; quality and release gates take priority)

## 1. Product vision
AZHYRO is a personal storytelling studio. It turns user-provided reflections, memories, milestones and photos into a polished, editable recap. The long-term signature experience is a cinematic slideshow video with real environments, motion, music and optional narration. AZHYRO is not a social network and sharing is never mandatory.

## 2. Audience and promise
Anyone who wants to reflect on a year and create a recap worth keeping or sharing. Story content must be grounded only in information the user supplies. Never fabricate memories, people, statistics, achievements, emotions or events.

## 3. Brand and visual direction
- Premium dark interface with restrained violet, purple, pink, coral and warm-gold accents.
- The editor UI may use dark glass surfaces; the generated story must not be limited to flat colour backgrounds.
- Story scenes should use real photographic environments: forests, rivers, waterfalls, lakes, beaches, oceans, mountains, valleys, deserts, cities, rainy streets, mist, sunrise/sunset and night skies.
- Prefer subtle cinematic camera movement, parallax and optimised living-environment loops where they materially improve the scene.
- Keep text readable using local contrast overlays, not opaque flat-colour cards by default.
- Responsive mobile-first layout; avoid horizontal overflow and respect reduced-motion preferences.
- Initial visual themes: Electric, Golden Hour, Midnight, Soft Memories and Pop Culture. Themes coordinate typography, grading, overlays and motion; they do not force plain backgrounds.

## 4. Confirmed product decisions
### Video output
- MP4 video is the primary future export.
- Also provide an animated preview and individual PNG slide exports.
- Support vertical 9:16, square 1:1 and landscape 16:9.
- Determine duration intelligently from content and slide count, with user controls in the editor.
- Target 1080p / 30 FPS for standard output; provide a lighter preview. 4K is a future premium possibility, not a launch promise.
- Never claim an export succeeded until the resulting file is available and validated.

### Music and audio
- Support user-uploaded audio and a curated built-in library of tracks AZHYRO has permission to distribute or stream for this purpose.
- One main track by default, with optional chapter-specific tracks.
- Automatic beat detection/synchronisation is the default; advanced editor offers manual timing and transition controls.
- Include trim, preview, volume, fade-in/fade-out and narration/music mixing.
- Validate formats, file sizes and duration. Do not bypass DRM or extract music from streaming services.
- Users must confirm they have rights to music they upload. Built-in tracks require documented licences and usage restrictions.

### Motion and scenes
- Offer both cinematic motion (slow zoom, pan, parallax, lighting) and energetic social styles (faster cuts, typography and beat-aware transitions).
- Real photographic backgrounds and short optimised video loops; scene choices may be automatically matched to story chapters.
- Users can accept automatic scenes, customise each scene or apply one environment throughout.
- Background library launches curated and grows over time. Core launch library is free; exclusive premium collections may be introduced later.
- Environmental motion should be optional or reduced when accessibility/performance settings require it.

### Editing
- Hybrid editor: approachable simple editor by default, advanced timeline available on demand.
- Simple editor: soundtrack, style, format, scene, theme, preview and export.
- Advanced editor: slide order, duration, transition, text animation, photo crop/position, scene, audio tracks and narration timing.
- Both full-screen photo treatment and collage layouts.
- Autosave, undo/redo, clear selection states and safe recovery from interrupted edits.

### Narration
- Optional AI narration; off by default.
- Multiple voice personalities: cinematic, friendly, energetic, emotional and playful.
- Expose only voices, accents and languages actually supported by the selected provider.
- Allow preview, script editing, speed/volume controls and per-chapter enable/disable.
- Narration must be based only on the user's supplied answers and edited script. Never invent facts.
- Disclose generated narration and comply with provider consent, privacy and retention requirements.

### Sharing and privacy
- Private by default. Export locally where practical; cloud storage/sharing only with clear opt-in.
- Explain local drafts are device/browser-local and are not cloud backups.
- If cloud sharing is added, use unpredictable tokens, expiry/revocation, server-side access checks and strict field allowlists.
- Never expose service-role or media-provider secrets in browser code.
- Support deletion and clear retention information.

## 5. Current MVP scope and implementation status
The current application has a homepage, guided/full-form questionnaire, local draft persistence, deterministic recap builder, editable slide preview and browser Canvas PNG export. These are implemented in the repository, but still require end-to-end verification.

The following are planned, not implemented: MP4 rendering, animated preview export, music library/uploads, beat synchronisation, living video environments, advanced timeline, photo-to-video scene layouts, AI narration, multi-aspect-ratio rendering, cloud history and paid features.

The first flagship remains Personal Wrapped 2026. Friendship, Relationship, Creator and Business Wrapped are future editions.

## 6. Questionnaire and story engine
Keep the existing eight questionnaire sections and chapter concepts. Most prompts remain optional. Guided and full-form modes must preserve the same answers. The story pipeline remains deterministic:

`answers → validate/normalise → detect available content → select chapters → compose grounded copy → choose scene/visual treatment → render`

No AI or network dependency is required for factual story generation. Sparse answers should create a shorter, honest story rather than filler. Playful awards require evidence in actual answers.

## 7. Rendering architecture principles
- Keep story data separate from presentation and rendering.
- Use one canonical scene/slide model consumed by preview, PNG and video renderers.
- Make aspect ratio, duration, motion preset, scene asset, photo layout, text layers and audio cues explicit typed properties.
- Rendering must be deterministic for a given project and render configuration.
- Do not use screen recording as the primary export pipeline.
- Use a reliable server-side or managed render worker for MP4 output; evaluate browser rendering only for lightweight previews.
- Keep media assets versioned and rights metadata attached.
- Validate fonts, images, audio and video assets before render starts.
- Add cancellation, progress reporting, retryable errors and render job status.
- Provide graceful fallback to PNG exports when video rendering is unavailable.

Detailed architecture and proposed milestones are in [cinematic-video-architecture.md](cinematic-video-architecture.md).

## 8. Quality and acceptance criteria
A release candidate must pass:
- Guest journey on Android Chrome and desktop.
- Guided/full-form answer persistence and draft recovery.
- Sparse/typical/detailed story tests with no fabricated content.
- All themes, photos and no-photo modes.
- Slide editing, ordering and hiding.
- PNG output dimensions and visual inspection with no clipped text or missing assets.
- For video release: all three aspect ratios, audio sync, chapter audio, captions, transitions, cancellation, failed-job recovery, output playback and file integrity.
- Reduced-motion and low-performance fallbacks.
- Privacy, upload validation, access control and deletion checks.
- No dead controls, false success messages, exposed secrets or unlicensed bundled media.

## 9. Monetisation
Keep core Personal Wrapped creation useful for free. Later options may include premium environment packs, premium themes, longer/higher-quality exports, cloud history and advanced customisation. Do not enable Paystack until entitlements, server-side payment verification, fulfilment, refunds and support flows are implemented and tested.
