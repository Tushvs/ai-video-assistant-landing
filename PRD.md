# PRD — AI Video Assistant Home Page
**Assessment:** Acdyon Technologies Frontend Challenge, Part 2 (Premium Home Page)

## 1. Product
**AI Video Assistant** — a RAG pipeline that lets you ask a video a question and get an answer with the exact timestamp it came from, instead of scrubbing through a 90-minute lecture or meeting recording.

**Real pipeline (this is a real project — keep every technical claim accurate):**
- Transcription: OpenAI Whisper
- Chunking + embedding: Sentence Transformers
- Vector storage / semantic retrieval: ChromaDB
- Orchestration + answer generation: LangChain + Mistral AI
- Backing framework: PyTorch

## 2. Target user
Students reviewing long lecture recordings, and anyone who has to search a long-form video (meeting recording, podcast, tutorial) for one specific moment instead of watching the whole thing.

## 3. Single job of the page
Get a technical reviewer to think "this person understands retrieval, not just prompting" within the first screen — the hero should demonstrate the actual mechanic (semantic query → timestamped answer), not just claim it.

## 4. Required sections (per assessment brief)
1. **Hero** — clear value prop + one strong CTA. Must *show* the product's core interaction, not describe it.
2. **Show, don't claim** — at least one section demonstrating the product (a mock interaction or real screenshot), not just feature bullets.
3. **One earned micro-interaction** — a single orchestrated moment, not scattered effects. (Hover states on cards/buttons are baseline polish, not the "one motion" — those can exist throughout.)
4. **Responsive** — clean at 390px and 1440px, no horizontal scroll.
5. **Dark mode** — all-or-nothing if attempted. Decide explicitly; don't half-do it.

## 5. Non-negotiables (from the brief — do not violate)
- **No fabricated testimonials, user counts, or logos.** This is a real personal project with no users yet — say that honestly in copy, or say nothing about traction at all. Do not invent numbers.
- Every animation and interaction must be something Tushar can explain line-by-line in a follow-up call. Nothing decorative that isn't understood.
- Respect `prefers-reduced-motion`.
- Visible keyboard focus states throughout.

## 6. Content sections to build
1. Nav: logo, links (How it works, Pipeline, Try it), CTA
2. Hero: headline, subhead, CTA, **signature interactive demo** (see DESIGN_BRIEF.md)
3. "How retrieval actually works" — 3 real pipeline stages (Transcribe → Embed & Index → Retrieve & Answer), each naming the real tool used. This section is a differentiator: most portfolio landing pages hide the mechanism behind marketing language; this one shows it, because the mechanism is the actual engineering work.
4. Feature grid (4 cards): semantic search across the whole video, timestamp-accurate answers, works on lectures/meetings/podcasts, runs on an open pipeline (no vendor lock-in) — only include claims that are true of the real build.
5. Final CTA
6. Footer with a small hidden interaction (easter egg, optional per brief)

## 7. What "attractive" means here (be specific, not vague)
Not: more animations. 
Yes: confident typography, one signature interactive moment done well, consistent hover language across every clickable element (cards, nav links, buttons all feel like the same design system), generous whitespace, a color/type system that's specific to *this* product (video + retrieval), not a generic SaaS template.
