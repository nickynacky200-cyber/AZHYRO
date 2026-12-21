# AZHYRO
### Every year leaves a story.

AZHYRO is a personalised year-in-review storytelling platform. It helps people turn their own answers, memories, milestones and photos into a beautiful, editable annual recap they can keep or share.

**A Nexxo Tech product.** AZHYRO has its own independent product identity.

## December 2026 MVP
The first release focuses on **Personal Wrapped 2026**:
- Guest-first creation; no account required.
- Guided, one-question-at-a-time questionnaire or full-form mode.
- Autosaved local draft and the ability to switch modes without losing answers.
- Five themes: Electric, Golden Hour, Midnight, Soft Memories and Pop Culture.
- Custom recap length (5–20 slides), selected from the user's actual answers.
- Photo and no-photo experiences.
- Instant and cinematic generation modes.
- Editable slides, full-screen preview and 1080 × 1920 PNG exports.
- Explicit opt-in sharing; private by default.

Future editions such as Friendship, Relationship, Creator and Business Wrapped are planned for later releases and are not part of the December MVP.

## Product principles
1. **Truthful storytelling:** never invent memories, statistics, achievements, people or events.
2. **User control:** optional questions, skip/back, edit, reorder, remove and delete.
3. **Privacy first:** private by default; sharing is deliberate, revocable and limited.
4. **Guest-first:** the core creation flow must work without sign-up or cloud persistence.
5. **Accessible and responsive:** mobile-first, comfortable on Android and desktop.
6. **No fake functionality:** clearly label unfinished features; do not simulate successful exports, uploads or sharing.

## Proposed stack
- Next.js App Router, TypeScript and Tailwind CSS
- Framer Motion and Lucide icons
- React Hook Form and Zod
- Supabase (Postgres, Auth and Storage only where needed)
- Vercel
- html-to-image or a maintained equivalent for PNG export
- Vitest and Playwright

Treat this stack as the approved starting point, but inspect the repository and current dependency versions before making changes.

## Getting started
The repository currently contains the product documentation. Application scaffolding is the first implementation milestone.

1. Install a supported Node.js LTS version.
2. Install dependencies after the Next.js app has been scaffolded: `npm install`.
3. Copy `.env.example` to `.env.local` when backend integration is introduced.
4. Run `npm run dev`.

Do not add real secrets to Git. Guest creation and the deterministic story engine should work without Supabase credentials.

## Documentation
- [Product specification](docs/product-spec.md)
- [Development roadmap](docs/roadmap.md)
- [Claude Code/build instructions](CLAUDE.md)

## Status
**Planning / foundation.** No production application functionality is claimed yet.
