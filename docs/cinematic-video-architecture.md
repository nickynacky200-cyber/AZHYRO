# AZHYRO — Cinematic Video Architecture

**Status:** Proposed architecture; no video-rendering capability is claimed as implemented.

## Goal
Turn the existing deterministic recap into a scene-based project that can power the live preview, PNG exports and eventually consistent MP4 video exports.

## Core principle: one project, multiple renderers
The questionnaire and story engine produce factual story content. A scene planner then attaches visual treatments and timing. Preview, PNG and MP4 renderers consume the same canonical project model.

`Answers → RecapStory → ScenePlan → Preview / PNG / MP4`

Never generate personal facts from imagery, music or narration. Scene matching is presentation-only.

## Proposed canonical model
- **StoryProject:** project ID, schema version, year, theme, story slides, selected format and render preferences.
- **StorySlide:** stable ID, chapter kind, eyebrow, title, body, visibility and user-edit state.
- **Scene:** stable ID, linked slide ID, scene asset ID, background treatment, overlay, motion preset, transition in/out and duration.
- **MediaAsset:** asset ID, kind (image/video/audio/font), source, dimensions/duration, MIME type, size, licence/rights metadata and attribution requirements.
- **PhotoLayer:** asset ID, layout (full-bleed/collage), crop/focal point, position, scale and motion.
- **AudioCue:** asset ID, start/end, trim points, gain, fades, chapter association and whether it is the main or chapter track.
- **NarrationCue:** chapter/slide association, editable script, selected voice/provider metadata, timing and enabled state.
- **RenderSettings:** aspect ratio, resolution, frame rate, codec/container, captions, motion intensity and reduced-motion mode.

Persist a schema version and provide migrations for saved projects as the model evolves.

## Scene catalogue
Use a curated catalogue with categories: forests, rivers/waterfalls/lakes, beaches/oceans, mountains/valleys, deserts, cities, rainy streets, mist/fog, sunrise/sunset and night skies/space.

Every bundled asset needs:
- Source and licence/permission record.
- Allowed use (preview, export, commercial, derivative/crop).
- Attribution requirements.
- Aspect ratio/resolution and file size.
- Whether looping is seamless and whether audio is included.
- A fallback static image.

Do not scrape random web imagery into production. Use original assets or assets with licences that explicitly permit the intended use.

## Motion and transitions
Ship two curated motion families:
- **Cinematic:** slow zoom, pan, parallax, soft light, mist and restrained fades.
- **Energetic:** faster cuts, kinetic typography and beat-aware transitions.

Use CSS/Framer Motion for interactive preview where practical. Use deterministic frame-based rendering for final MP4 so output does not depend on screen capture or the user's display refresh rate. Always provide a reduced-motion path.

## Audio pipeline
- Upload only supported user-owned files; validate MIME, decodeability, duration and size.
- Built-in library must be licensed for the product's intended use and export/sharing contexts.
- Main track is the default; chapter-specific tracks override or layer according to clear mixing rules.
- Beat detection suggests markers; user can edit markers in the advanced timeline.
- Keep audio cues in a single project timebase.
- Add fades and ducking for narration.
- Never download, rip or bypass DRM on streaming music.

## Rendering pipeline
Recommended shape:
1. Client validates the project and requests an export.
2. Server authenticates/authorises the job and creates a short-lived render job.
3. Worker loads a versioned project snapshot and approved media assets.
4. Worker renders frames and mixes audio with fixed timing/settings.
5. Worker validates output container, duration, dimensions and audio/video sync.
6. Result is stored temporarily or in user-authorised storage with expiry/cleanup.
7. Client receives job status and a download/share URL only after validation succeeds.

Evaluate a managed rendering service or dedicated worker after a small prototype. Compare:
- Per-minute/per-export cost and free-tier limits.
- Font and custom asset support.
- Audio mixing, transitions and multi-aspect-ratio support.
- Job queue, retries, cancellation and concurrency.
- Data region, retention, security and signed download URLs.
- Cold-start and export latency.
- Operational burden and ability to scale.

Do not assume a browser-only renderer can reliably export long, high-resolution MP4 on low-memory Android devices. Browser rendering may be used for a lightweight preview, not as the sole production export path.

## Performance strategy
- Serve responsive image variants and compressed loops.
- Lazy-load offscreen scenes.
- Keep a static fallback for every video environment.
- Avoid loading multiple full-resolution background videos at once.
- Respect reduced motion, data saver and low-memory devices.
- Provide preview quality controls and clear export estimates.
- Cache immutable licensed assets with versioned URLs.

## Security and privacy
- Validate uploads server-side; never trust filename or client MIME alone.
- Limit file size, duration, dimensions and decode resource use.
- Use signed, short-lived URLs for private assets.
- Keep provider credentials server-side.
- Apply retention/cleanup to abandoned render jobs and temporary outputs.
- Do not make recaps public by default.
- Keep user-provided stories separate from provider telemetry where possible.

## Incremental delivery
1. Stabilise current questionnaire/story/editor/PNG journey.
2. Add typed scene/project model and static real-photo backgrounds.
3. Add motion preview and multi-ratio layout.
4. Add audio studio and beat markers.
5. Add advanced timeline and photo layers.
6. Prototype and select reliable MP4 rendering infrastructure.
7. Add optional narration.
8. Run end-to-end QA and release behind a feature flag.

## Non-goals for the first video prototype
- 4K exports.
- Public social feed.
- Automatic access to a user's streaming subscriptions.
- Automatic story-writing that invents missing personal details.
- Unlicensed commercial music or stock footage.
