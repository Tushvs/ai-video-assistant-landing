# DESIGN_BRIEF.md — AI Video Assistant

## Why this direction
Avoiding the three AI-landing-page defaults: (1) warm cream bg + serif + terracotta accent, (2) near-black bg + single neon accent, (3) broadsheet hairline-rule newspaper layout. This product is about *finding a moment inside a timeline* — so the design vocabulary comes from video editing / caption tooling: scrubbers, waveforms, timestamps, caption typography — not from generic SaaS marketing pages.

## Color tokens
| Token | Hex | Use |
|---|---|---|
| `bg` | `#E9ECEF` | page background — cool paper, not cream |
| `surface` | `#FFFFFF` | cards, panels |
| `surface-dark` | `#14171F` | hero demo panel background (the "player" area) |
| `ink` | `#14171F` | primary text |
| `ink-soft` | `#4A4F5C` | secondary text |
| `muted` | `#7A8090` | tertiary/meta text |
| `border` | `#D7DBE0` | hairlines, card borders |
| `amber` | `#F0B429` | caption/subtitle accent — used on the demo's caption text and the "answer found" highlight |
| `teal` | `#16A394` | AI/retrieval signal accent — waveform active state, links, focus rings |

Two accents, not one — amber = "what the video is saying" (captions), teal = "what the AI found" (retrieval signal). This mapping is *meaningful*, not decorative, and gives you a real answer if asked "why two accent colors."

## Type
- **Display:** Manrope (600/700) — headlines, section titles. Confident geometric sans, not the serif-cream cliché.
- **Body:** Inter (400/500) — all paragraph copy.
- **Mono:** JetBrains Mono (400/500) — timestamps (`00:14:32`), pipeline stage labels, technical captions. This is the one typographic signature: real timestamps in a real monospace, everywhere a timestamp appears.

## Layout concept
```
[nav: logo — links — CTA]

[HERO]
  eyebrow (mono): "ASK YOUR VIDEO ANYTHING"
  headline: confident, 2 lines max
  subhead: 1 sentence, honest, no fake stat
  CTA button
  ↓
  [SIGNATURE DEMO — dark panel, see below]

[HOW RETRIEVAL WORKS — 3 stage cards, sequential, mono stage numbers]

[FEATURE GRID — 4 cards, 2x2 on mobile]

[FINAL CTA]

[FOOTER — hidden interaction]
```

## Signature element: "Ask → Jump" demo
This is the ONE orchestrated motion moment. Build it as a self-contained component:

1. A dark "player" panel shows a horizontal timeline/scrubber with a subtle waveform (static SVG path is fine, doesn't need real audio data).
2. Below it, a chat-style input shows a question typing in (e.g. *"When do they explain the embedding step?"*) — animated as if typed, or simply revealed.
3. On completion: the scrubber's playhead animates sliding to a specific timestamp position, a marker pulses at that point (teal), and a caption line fades in below in amber mono text: `00:14:32 — "...that's where we chunk and embed each segment..."`
4. This whole sequence runs once on scroll-into-view (use Framer Motion's `whileInView`), and again on a "Try another question" button click that cycles to a second pre-set question.

This directly demonstrates the real mechanic — semantic query matched to a timestamped transcript chunk — which is defensible in the follow-up call because it's literally what the ChromaDB retrieval step does.

## Hover language (consistent system, not per-element improvisation)
- Cards: `translateY(-2px)` + border color shifts from `border` to `teal`, 150ms ease
- Buttons: background darkens slightly + `translateY(-1px)`
- Nav links: teal underline draws in from left, 200ms
- Feature icons: subtle scale (1.0 → 1.05) on card hover, not independently animated

## Dark mode decision
Recommend: **skip it explicitly**, same reasoning as before — a half-implemented dark mode costs more than a fully-realized light mode. State this as a deliberate call in DECISIONS.md, not an omission. If Tushar wants to attempt it in a second pass with time remaining, it must re-derive both accent colors for dark contrast, not just invert bg/text.

## Motion budget (be strict about this)
- ONE orchestrated moment: the Ask → Jump demo.
- Hover states everywhere else are fine and expected — they are not "extra animation," they're baseline interactivity.
- No page-load fade-ins on every section, no parallax, no more than one scroll-triggered reveal beyond the hero demo. If Antigravity's output adds more, strip it back.
