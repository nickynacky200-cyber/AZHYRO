# AZHYRO — Development Roadmap

This roadmap is ordered by dependencies and risk. Complete and verify each milestone before moving on. The December 30, 2026 launch date is an ambitious target; quality and privacy take priority.

## Milestone 0 — Repository and engineering foundation
- [ ] Inspect repository, branch, existing files and project settings.
- [ ] Scaffold Next.js App Router + TypeScript + Tailwind.
- [ ] Add linting, formatting, type-check and test scripts.
- [ ] Establish accessible design tokens and reusable layout primitives.
- [ ] Add `.env.example` with placeholders only.
- [ ] Add README setup instructions and architecture notes.
- [ ] Confirm clean install, local dev server and production build.

**Exit gate:** clean build and documented local setup.

## Milestone 1 — Visual foundation and homepage
- [ ] Build responsive navigation and footer.
- [ ] Build premium dark AZHYRO design system.
- [ ] Create homepage hero with an authentic sample recap preview.
- [ ] Add how-it-works, theme preview, privacy explanation, FAQ and CTA.
- [ ] Add editions page; future editions clearly marked Coming Soon.
- [ ] Create About, Privacy and Terms pages with accurate wording.
- [ ] Check mobile layouts, keyboard navigation, contrast and reduced motion.

**Exit gate:** homepage is polished and responsive; no dead controls or fake claims.

## Milestone 2 — Questionnaire and draft state
- [ ] Implement the eight questionnaire sections in the product spec.
- [ ] Implement guided one-question-at-a-time mode.
- [ ] Implement full-form / accordion mode.
- [ ] Preserve values when switching modes.
- [ ] Add back, skip, progress and resume behaviour.
- [ ] Add conditional optional follow-ups.
- [ ] Add Zod validation without making optional prompts mandatory.
- [ ] Add local draft autosave and clear-draft action.
- [ ] Explain that local drafts are device/browser-local, not cloud backups.
- [ ] Test refresh, navigation, sparse answers and mode switching.

**Exit gate:** no answer loss during normal navigation or mode changes.

## Milestone 3 — Deterministic story engine
- [ ] Define typed questionnaire and recap data models.
- [ ] Normalise and validate input.
- [ ] Detect available content and select chapters.
- [ ] Compose chapter copy from tested templates/rules.
- [ ] Implement 5–20 slide selection without empty filler.
- [ ] Add evidence-based playful awards.
- [ ] Implement appropriate opening and closing slides.
- [ ] Add unit tests for empty, sparse, typical and detailed answers.
- [ ] Verify that the engine never fabricates personal details.

**Exit gate:** deterministic, repeatable output grounded only in user answers.

## Milestone 4 — Themes and generation experience
- [ ] Implement Electric theme.
- [ ] Implement Golden Hour theme.
- [ ] Implement Midnight theme.
- [ ] Implement Soft Memories theme.
- [ ] Implement Pop Culture theme.
- [ ] Add photo and no-photo layouts.
- [ ] Implement instant generation state.
- [ ] Implement cinematic generation/presentation state.
- [ ] Ensure both modes use the same story data.
- [ ] Add reduced-motion support.

**Exit gate:** all themes and both generation modes work with varied answer sets.

## Milestone 5 — Preview, editor and PNG export
- [ ] Build full-screen recap preview.
- [ ] Edit slide title and body.
- [ ] Change theme, add/hide/reorder slides.
- [ ] Regenerate copy from original answers.
- [ ] Add/replace/crop/remove photos.
- [ ] Export one slide as 1080 × 1920 PNG.
- [ ] Export all slides as a batch.
- [ ] Wait for fonts and images before capture.
- [ ] Add export failure handling and download fallback.
- [ ] Verify exported files visually on Android and desktop.

**Exit gate:** no clipped text, missing images, incorrect crops or editor controls in exports.

## Milestone 6 — Backend and privacy (only as needed)
- [ ] Decide which features genuinely require cloud persistence.
- [ ] Create Supabase project configuration and versioned migrations.
- [ ] Implement least-privilege RLS policies.
- [ ] Add private recap persistence only if required.
- [ ] Implement opt-in share links with random high-entropy tokens.
- [ ] Store token hashes where practical.
- [ ] Implement expiry and revocation.
- [ ] Ensure public endpoint returns only approved fields.
- [ ] Validate uploads and enforce size/type limits.
- [ ] Rate-limit endpoints and minimise analytics.
- [ ] Test access boundaries with anonymous and authenticated roles.
- [ ] Document deletion and retention behaviour.

**Exit gate:** private-by-default behaviour verified; no public unrestricted reads or exposed secrets.

## Milestone 7 — Release QA and deployment
- [ ] Run lint, type-check, unit tests and production build.
- [ ] Run Playwright end-to-end tests for the full guest journey.
- [ ] Test Android Chrome and desktop browsers.
- [ ] Test slow network, failed upload, failed export and storage unavailable.
- [ ] Test privacy, share expiry and revocation.
- [ ] Review accessibility, reduced motion and keyboard support.
- [ ] Add Vercel environment variables only when needed.
- [ ] Deploy preview and test it before production.
- [ ] Configure `azhyro.nexxotech.name.ng` only after DNS ownership/configuration is confirmed.
- [ ] Publish only when all launch-critical acceptance criteria pass.

**Exit gate:** no critical bugs, privacy failures, misleading UI or broken core journey.

## Suggested schedule (Dec 21–30, 2026)
| Date | Focus |
|---|---|
| Dec 21 | Product foundation and repo setup |
| Dec 22–23 | Homepage, design system and questionnaire |
| Dec 24–25 | Story engine and themes |
| Dec 26–27 | Editor, photos and exports |
| Dec 28 | Backend/privacy/sharing if needed |
| Dec 29 | QA and fixes |
| Dec 30 | Launch only if release gates pass |

This schedule is intentionally aggressive. Cut nonessential scope before cutting testing, privacy or accuracy.

## Future roadmap (after MVP)
- Friendship Wrapped
- Relationship Wrapped
- Creator Wrapped
- Business Wrapped
- Video recap export
- Optional accounts and cloud recap history
- Premium themes and advanced customisation
- Paystack payments only after entitlements, fulfilment and refunds are tested
