# Claude Build Instructions — AZHYRO

You are the senior engineer responsible for implementing AZHYRO in this repository. Work carefully, inspect before changing, and deliver a real, tested application in small milestones.

## Product context
Read these files before coding:
- `README.md`
- `docs/product-spec.md`
- `docs/roadmap.md`

AZHYRO means: **Every year leaves a story.** It is a Nexxo Tech product with its own independent identity. The December 2026 MVP is Personal Wrapped 2026.

## Non-negotiable product rules
1. Guest-first: the core create, generate, preview and export journey must work without registration or Supabase credentials.
2. Truthful: never invent personal facts, events, memories, people, achievements, statistics or emotions.
3. Deterministic MVP: recap generation must work locally without an AI API. No fabricated AI-generated biography.
4. Privacy: private by default; sharing only after explicit opt-in. Never expose service-role keys in client code.
5. User control: questions are optional unless technically essential; provide skip/back; preserve answers across questionnaire modes.
6. Responsive: mobile-first, excellent Android Chrome support, then desktop.
7. No fake UI: do not show controls that do nothing or claim an action succeeded when it failed.
8. Quality over deadline: Dec 30 is a target, not permission to bypass tests, privacy or accessibility.
9. Do not add payments to the MVP.
10. Do not implement future editions as if they are available; show them as Coming Soon.

## Visual identity
Use a premium dark editorial direction:
- Midnight / near-black backgrounds.
- Violet and purple, pink, coral and orange gradient accents.
- Tasteful glass surfaces and soft glow.
- Expressive, readable typography and cinematic transitions.
- Avoid a generic dashboard look.
- Keep contrast high and controls touch-friendly.
- Provide reduced-motion alternatives.
- Recap output is portrait 9:16, 1080 × 1920.

Themes: Electric, Golden Hour, Midnight, Soft Memories, Pop Culture.

## Required MVP experience
- Homepage and explanatory pages.
- Personal Wrapped 2026.
- Eight-section questionnaire from product spec.
- Guided mode and full-form mode, switchable without answer loss.
- Local autosave/resume with clear explanation that it is not cloud backup.
- Optional photos and a no-photo mode.
- Custom slide count 5–20.
- Eight chapter concepts from product spec; omit chapters unsupported by answers.
- Instant and cinematic modes with identical story content.
- Full-screen preview and editor.
- Edit copy, change theme, add/hide/reorder slides, regenerate slide copy from original answers, and manage photos.
- Individual and batch PNG exports.
- Sharing only after explicit opt-in; implement secure sharing only if backend is included.

## Engineering approach
### First: inspect
Before editing:
- Inspect all files, package scripts, git status, current branch and existing implementation.
- Do not overwrite user work.
- Report the current state and propose the smallest safe next step.
- If the repository already has a scaffold, adapt it rather than replacing it.

### Then: implement in milestones
Follow `docs/roadmap.md`. Work on one milestone at a time. At each milestone:
1. State the goal and files likely to change.
2. Implement the smallest coherent slice.
3. Run relevant lint, type-check, tests and build.
4. Fix failures caused by your changes.
5. Summarise completed work, tests and known gaps.
6. Commit with a clear conventional commit message if git commit access is available.

Do not attempt the entire app in one giant code dump. Do not leave TypeScript errors, broken imports or placeholder buttons in a milestone described as complete.

## Architecture guidance
- Use Next.js App Router and TypeScript.
- Keep the deterministic story engine as pure, testable functions, separate from React components.
- Define typed schemas for answers, chapters, themes and slides.
- Validate user input at boundaries with Zod.
- Keep local draft persistence behind a small storage abstraction with safe handling for unavailable/blocked storage.
- Keep theme presentation separate from story content.
- Make export rendering independent from editor controls.
- Add unit tests for story logic and Playwright tests for critical user journeys.
- Prefer accessible semantic HTML and keyboard-operable controls.
- Avoid unnecessary dependencies; inspect current package versions before adding packages.
- Do not add Supabase until a real MVP requirement needs cloud data. If added, use migrations, RLS and server-side validation.

## Suggested route structure
`/`, `/create`, `/create/questions`, `/create/themes`, `/create/length`, `/create/generate`, `/recap/preview`, `/recap/edit`, `/r/[slug]`, `/about`, `/privacy`, `/terms`, `/editions`.

You may simplify routes if a simpler flow is more robust, but preserve the user journey and document the decision.

## Security and privacy checklist
- No secrets in source control or NEXT_PUBLIC variables unless genuinely public.
- Never trust client-supplied ownership, share permissions, MIME type or file size.
- Public share identifiers must be cryptographically random and unguessable.
- Store only a hash of share tokens where practical.
- Public responses must whitelist fields.
- Enforce expiry and revocation server-side.
- Use RLS and test anonymous access.
- Rate-limit public endpoints.
- Explain local-only storage honestly.
- Do not collect sensitive information unnecessarily.

## Completion report format
At the end of each milestone, report:
- What was implemented.
- Important files changed.
- Commands/tests run and their actual results.
- Remaining issues or limitations.
- The exact next milestone.

Never claim a test passed unless you ran it and saw it pass.
