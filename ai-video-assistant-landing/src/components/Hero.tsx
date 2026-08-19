import AmbientChips from './AmbientChips'
import DemoPanel from './DemoPanel'

export default function Hero() {
  return (
    /*
     * Full-bleed section so background texture spans edge-to-edge.
     * Content is constrained inside via the inner max-w-6xl div.
     * `relative` establishes the stacking context for AmbientChips.
     */
    <section id="hero" className="relative overflow-hidden">

      {/* ── Background texture (full-bleed) ──────────────────────────────
          Layer 1: teal radial bloom from top-center — faint retrieval glow
          Layer 2: amber radial from bottom-right — faint video warmth
          Layer 3: 28px dot-grid at low opacity — gives dead grey space texture
      ─────────────────────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 75% 45% at 50% -5%, rgba(22,163,148,0.07) 0%, transparent 72%),
            radial-gradient(ellipse 55% 35% at 85% 105%, rgba(240,180,41,0.05) 0%, transparent 65%),
            radial-gradient(circle, rgba(215,219,224,0.65) 1px, transparent 1px)
          `,
          backgroundSize: 'auto, auto, 28px 28px',
        }}
      />

      {/* ── Floating ambient chips (xl+ only, framer-motion) ── */}
      <AmbientChips />

      {/* ── Content container ───────────────────────────────────────────── */}
      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-4 md:pt-40 md:pb-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">

          {/* ── Eyebrow badge ── */}
          <div
            id="hero-eyebrow"
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full
                       border border-teal/40 bg-teal/[0.08] mb-10 md:mb-12"
          >
            <span className="w-2 h-2 rounded-full bg-teal shrink-0" />
            <p className="font-mono text-sm font-semibold tracking-[0.15em]
                          uppercase text-teal leading-none">
              Ask Your Video Anything
            </p>
          </div>

          {/* ── Headline ──
              Winner from 3 candidates: "Stop scrubbing. Start asking."
              Rationale: names the exact pain (manual scrubbing) and the exact
              solution in two punchy clauses; short enough for 2 lines at 8xl.
              leading-[0.92] is intentional tight spacing for display type.
          ── */}
          <h1
            id="hero-headline"
            className="font-display font-bold text-ink tracking-tight leading-[0.92]
                       text-6xl sm:text-7xl lg:text-8xl
                       mb-8 md:mb-10"
          >
            Stop scrubbing.<br />
            Start asking.
          </h1>

          {/* ── Subhead — honest, no traction claims ── */}
          <p
            id="hero-subhead"
            className="font-body text-base sm:text-lg text-inkSoft leading-relaxed
                       max-w-lg md:max-w-xl mb-12 md:mb-14"
          >
            Ask your video a plain-English question and get the answer with the
            exact timestamp it came from — built on a real RAG pipeline using
            Whisper, ChromaDB, and Mistral AI.
          </p>

          {/* ── CTA ──
              Arrow in its own <span> so group-hover:translate-x only
              moves the icon without shifting the text baseline.
          ── */}
          <a
            href="#try-it"
            id="hero-cta"
            className="group inline-flex items-center gap-3 px-10 py-[1.1rem] rounded-xl
                       bg-ink text-bg font-body font-semibold text-base
                       transition-all duration-150
                       hover:-translate-y-px hover:bg-[#0c0f14]
                       focus-visible:outline-offset-2 select-none"
          >
            Try it free
            <span
              aria-hidden="true"
              className="inline-flex transition-transform duration-150
                         group-hover:translate-x-[3px]"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>

        {/* ── Demo panel — replaces the old placeholder div ── */}
        <DemoPanel />

      </div>
    </section>
  )
}
