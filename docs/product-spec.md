# AZHYRO — Product Specification

**Tagline:** Every year leaves a story.  
**Product owner:** Nexxo Tech  
**MVP:** Personal Wrapped 2026  
**Target launch:** December 30, 2026 (ambitious target, not a quality guarantee)

## 1. Product vision
AZHYRO turns a person's own reflections about a year into a polished, personal, story-led recap. It is not a social network and should not require users to publish anything. The experience should feel like a premium editorial story: expressive typography, cinematic transitions, rich gradients and thoughtful pacing.

## 2. Audience and core promise
Anyone who wants to reflect on their year and create a recap worth keeping or sharing. The core promise is to transform user-provided information into a coherent visual story without fabricating personal facts.

## 3. Brand and visual direction
- Premium dark interface with midnight backgrounds.
- Violet/purple, pink and coral/orange accents and gradients.
- Glass-like surfaces used with restraint; clear contrast and readable type.
- Editorial layouts, large typography, soft glow and cinematic transitions.
- Responsive mobile-first layout; no horizontal overflow.
- Recap slides are portrait 9:16, designed at 1080 × 1920 for export.
- Five initial themes: Electric, Golden Hour, Midnight, Soft Memories and Pop Culture.

## 4. MVP scope

### Included
- Personal Wrapped 2026 only.
- Guest-first flow; no mandatory registration.
- Guided questionnaire and full-form questionnaire.
- Autosaved local draft, back/skip controls, progress and lossless mode switching.
- Optional questions and conditional follow-ups.
- Deterministic story generation based only on supplied answers.
- 5–20 user-selected slides, with chapter selection based on available content.
- Five themes and both photo/no-photo modes.
- Instant generation and cinematic presentation mode using the same story engine.
- Full-screen preview and editing.
- Edit text, change theme, add/hide/reorder slides, regenerate a slide from existing answers, and add/replace/crop/remove photos.
- Individual and batch PNG export.
- Native share / WhatsApp share where supported, plus download and copy-link fallbacks.
- Private-by-default data handling; public sharing only after explicit opt-in.
- Basic privacy, terms, about, FAQ and editions pages.

### Not in December MVP
- Friendship Wrapped, Relationship Wrapped, Creator Wrapped and Business Wrapped.
- Video export.
- Mandatory accounts, paid plans, subscriptions or Paystack checkout.
- AI-generated personal facts or AI-dependent generation.
- Public profiles, feeds, likes, comments or social-network features.
- Any feature that cannot be completed and tested safely before launch.

## 5. User journey
1. Visitor lands on the homepage and understands the product.
2. Visitor selects Create My 2026 Wrapped.
3. Visitor chooses guided or full-form questionnaire.
4. Visitor answers any questions they wish; they can skip optional prompts.
5. Draft is autosaved locally and survives navigation/reload where browser storage permits.
6. Visitor chooses photo/no-photo mode, theme and slide count (5–20).
7. Engine validates and normalises answers, detects available content, selects suitable chapters and builds slides.
8. Visitor chooses instant or cinematic presentation.
9. Visitor previews and edits the recap.
10. Visitor exports PNGs or explicitly creates a shareable link.
11. Visitor can revoke a public link and delete their recap data where stored.

## 6. Questionnaire

The questionnaire contains eight sections. Most prompts are optional. Never pressure a user to disclose painful, intimate, medical, financial, political or otherwise sensitive details. Avoid implying that a person had a particular kind of experience.

### Section 1 — About you
- Name or nickname (optional)
- Recap year (2026 by default)
- Location (optional)
- Age range (optional; avoid collecting exact date of birth)
- Profile photo (optional)

### Section 2 — Your year
- Describe the year in three words
- Give the year a title
- Overall mood / tone
- What did you expect from the year?

### Section 3 — Biggest moments
- Biggest achievement or milestone
- Proudest moment
- Happiest moment
- Favourite experience
- What are you grateful for?

### Section 4 — Your people
- People who made the year special (names/nicknames optional)
- Who supported you?
- A shared moment worth remembering
- Someone you want to appreciate

### Section 5 — The unexpected chapter
- What surprised you?
- A challenge you are comfortable mentioning (optional)
- What changed unexpectedly?

### Section 6 — Character development
- Biggest lesson
- Something you overcame (optional)
- How have you changed?
- A skill or habit you developed

### Section 7 — Favourites
- Song / artist
- Film or series
- Food
- Place
- Hobby or favourite experience

### Section 8 — Looking forward
- A goal for the coming year
- Something to leave behind
- What are you hopeful about?
- A message to your future self

Guided mode asks one question at a time. Full-form mode shows sections in an organised form/accordion. Switching modes must preserve all entered values. Users can go back, skip, and resume. Follow-up prompts may adapt to prior answers but must not block progress.

## 7. Recap chapters and slide rules
Eight standard chapter concepts:
1. Your 2026
2. Your Personality
3. Your Biggest Win
4. Core Memories
5. The Plot Twist
6. Character Development
7. Your Awards
8. Hello 2027

The slide count is user-selected from 5 to 20. The engine may create multiple slides for rich chapters, but must not pad a sparse recap with empty or repetitive content. It may omit chapters without supporting answers. Keep an appropriate opening and closing. Allow users to add, hide, delete where safe, and reorder slides in the editor.

Awards are playful labels inferred from actual answers, not objective measurements. Examples: Comeback Champion, Silent Achiever, Memory Collector, Risk Taker, Dream Chaser, Plot Twist Survivor and Growth Champion. Do not assign an award without evidence in the user's responses.

## 8. Story engine requirements
Use a deterministic pipeline:

`answers → validate/normalise → detect available content → select chapters → compose template-based copy → apply theme → create slides`

- No API key or network access is required for generation.
- Never invent names, dates, events, metrics, achievements, emotions or relationships.
- Do not infer sensitive personal traits.
- Use neutral fallback wording only when it remains truthful.
- Empty answers should result in omitted content, not fabricated filler.
- Keep the original answers available so a user can regenerate or edit a slide.
- Test the engine with sparse, typical and detailed answer sets.

## 9. Generation modes
- **Instant:** generate the recap quickly with a concise loading state.
- **Cinematic:** present a more elaborate animated generation sequence.
Both modes must use the exact same deterministic story output. Animation must not imply AI analysis or work that did not occur.

## 10. Editing and export
Editor:
- Edit slide title and body copy.
- Change theme.
- Add, hide and reorder slides.
- Regenerate slide text from the same answers.
- Add, replace, crop and remove images.
- Preview at full screen and at export dimensions.

Export:
- 1080 × 1920 portrait PNG.
- Export one slide or all slides.
- Wait for fonts and images to load before capture.
- Avoid clipping, missing glyphs, unexpected backgrounds and incorrect image crops.
- Exclude editor controls from exported images.
- Provide actionable errors and a fallback if batch export fails.
- Test on Android Chrome and desktop browsers.

## 11. Sharing and privacy
- Private by default.
- No public link until the user explicitly chooses to share.
- Use high-entropy, unpredictable share tokens; store only a hash where practical.
- Share endpoint returns only approved recap fields.
- Support expiry and revocation.
- Validate ownership and access server-side.
- Apply database row-level security (RLS) to private records.
- Never expose Supabase service-role credentials in browser code.
- Validate upload type, size and ownership; do not trust client MIME alone.
- Rate-limit public endpoints and analytics.
- Provide clear deletion behaviour.
- Local guest drafts are stored on the user's device and are not a cloud backup. Explain this honestly.
- Avoid collecting analytics that are unnecessary for the MVP.

## 12. Technical architecture
Recommended starting stack:
- Next.js App Router + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide icons
- React Hook Form + Zod
- Supabase Postgres/Auth/Storage only where required
- Vercel hosting
- html-to-image or equivalent for PNG generation
- Vitest + Playwright

Suggested routes:
- `/` homepage
- `/create` creation entry
- `/create/questions` questionnaire
- `/create/themes` theme selection
- `/create/length` slide count
- `/create/generate` generation experience
- `/recap/preview` preview
- `/recap/edit` editor
- `/r/[slug]` public share view
- `/about`, `/privacy`, `/terms`, `/editions`

Suggested data entities if cloud persistence is implemented:
- `profiles`
- `themes`
- `recaps`
- `recap_shares`
- `analytics_events`

Do not build a database before confirming which MVP features truly need cloud persistence. Guest creation must work without Supabase configuration. Use migrations for schema changes and document rollback considerations.

## 13. Quality and acceptance criteria
A release candidate is acceptable only when:
- A guest can complete the core flow without creating an account.
- Guided and full-form modes preserve the same answers.
- Draft autosave and resume work reliably within documented browser limits.
- Sparse answers do not create fabricated or repetitive slides.
- Slide count remains within the selected 5–20 range, subject to a clear explanation if content cannot support the requested count.
- All five themes render correctly.
- Photo and no-photo modes both work.
- Instant and cinematic modes produce identical story content.
- Editing and reordering work.
- PNG exports are correct at 1080 × 1920.
- Sharing is private by default, opt-in, revocable and access-controlled.
- Android and desktop layouts have no critical usability defects.
- No secrets are committed and no critical security issues remain.
- No visible control falsely claims to work.

## 14. Launch approach
December 30, 2026 is a target, not a reason to skip testing. If core privacy, accuracy, export or mobile requirements are not met, reduce scope or delay launch rather than ship unsafe or misleading functionality.
