# AZHYRO
### Every year leaves a story.

AZHYRO is a personal storytelling studio. It turns a person's own reflections, memories, milestones and photos into an editable visual recap, with a roadmap toward cinematic, music-led video exports.

**A Nexxo Tech product.** AZHYRO has its own independent product identity.

## Current implementation
The production app currently includes:
- Responsive landing page and creation flow.
- Guided and full-form questionnaire modes.
- Local browser draft persistence.
- Deterministic recap generation from user-provided answers.
- Editable recap slides, theme selection, slide visibility and ordering.
- Browser-based PNG export and sharing fallbacks.
- Experimental in-browser MP4 export using Mediabunny/WebCodecs, with scene cards, transitions, 30 FPS encoding and optional locally stored main-track audio.

The deployed application is at [azhyro.vercel.app](https://azhyro.vercel.app). A successful Vercel deployment confirms build/deployment status, not full end-to-end QA. See the roadmap for outstanding verification.

## Product direction
The flagship experience remains **Personal Wrapped 2026**. The next major product evolution is a cinematic video studio:
- MP4 slideshow exports, animated preview and individual PNG slides.
- Vertical 9:16, square 1:1 and landscape 16:9 formats.
- Cinematic and energetic motion presets.
- User-uploaded music and a properly licensed built-in music catalogue.
- Automatic beat synchronisation with manual timing controls.
- One main soundtrack with optional chapter-specific tracks.
- Real photographic environments and optimised moving scenery.
- Full-screen photos and collage layouts.
- Optional AI narration with multiple voice personalities.
- Simple editor by default and a more capable advanced timeline editor.

The first MP4 export path is now implemented as a **device-side experimental renderer**. It creates MP4 in the browser using WebCodecs, supports the selected aspect ratio, chapter timing/transitions and optional main-track music with fades. It is limited to 90 seconds and depends on browser codec support and available device memory. It is not a server render worker and has not yet passed end-to-end device QA. Built-in licensed music, chapter-specific tracks, automatic beat-sync, live environment video loops, narration and a server-side queued rendering service remain unimplemented.

## Product principles
1. **Truthful storytelling:** never invent memories, statistics, achievements, people or events.
2. **User control:** optional questions, skip/back, edit, reorder, hide and delete.
3. **Privacy first:** private by default; sharing is deliberate, revocable and limited.
4. **Guest-first:** core creation works without sign-up or cloud persistence.
5. **Accessible and responsive:** mobile-first, comfortable on Android and desktop.
6. **No fake functionality:** clearly label unfinished features; never simulate successful exports, uploads or sharing.
7. **Rights-aware media:** use licensed music, narration and visual assets; users must have rights to uploaded media.
8. **Performance-aware visuals:** optimise video loops, image sizes and rendering for mobile devices and variable network quality.

## Current stack
- Next.js App Router, TypeScript and React
- Tailwind CSS
- Framer Motion and Lucide
- Vercel deployment
- Deterministic recap builder and browser Canvas PNG renderer

Potential future additions (evaluate before adopting): schema validation, unit/e2e testing, object storage for uploads, a server-side or managed video-rendering pipeline, licensed media catalogue and narration provider. Do not add secrets to Git or expose privileged keys in browser code.

## Local development
1. Install a supported Node.js LTS version.
2. Install dependencies: `npm install`.
3. Run `npm run dev`.
4. Run `npm run build` before proposing a release.

No Supabase credentials are required for the current guest-first local creation flow.

## Documentation
- [Product specification](docs/product-spec.md)
- [Development roadmap](docs/roadmap.md)
- [Cinematic video architecture](docs/cinematic-video-architecture.md)
- [Claude/build instructions](CLAUDE.md)
