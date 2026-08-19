import { useState, useEffect, useRef, useCallback } from 'react'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion'

/* ─────────────────────────────────────────────────────────────
   Constants
───────────────────────────────────────────────────────────── */

/** 40 bar heights (0–100). Hand-tuned: quieter edges, loud middle. */
const WAVEFORM: number[] = [
  16, 25, 19, 32, 24, 44, 52, 40, 65, 72, 58, 78, 86, 75, 91, 83, 96, 87, 81, 91,
  76, 87, 93, 84, 90, 80, 70, 63, 57, 71, 60, 48, 43, 36, 40, 30, 25, 20, 17, 13,
]

/**
 * Two preset Q&A pairs that cycle on "Try another question".
 * playheadPct is a percentage of the waveform width — purely visual,
 * not mathematically derived from the timestamp (this is a mock demo).
 */
const PRESETS = [
  {
    question:  'When do they explain the embedding step?',
    playheadPct: 65,
    timestamp: '00:14:32',
    caption:   "...that's where we chunk and embed each transcript segment...",
  },
  {
    question:  "What's used for the vector search?",
    playheadPct: 40,
    timestamp: '00:22:10',
    caption:   '...ChromaDB handles the similarity search against those embeddings...',
  },
] as const

type Phase = 'idle' | 'typing' | 'sliding' | 'complete'

/* ─────────────────────────────────────────────────────────────
   Small icons
───────────────────────────────────────────────────────────── */
function VideoFileIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4.5 4l4 2-4 2V4z" fill="currentColor" />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M2 7h10M8 3l4 4-4 4"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ─────────────────────────────────────────────────────────────
   DemoPanel
   ─────────────────────────────────────────────────────────────
   Sequence (animated path):
     1. Scroll into view → phase: idle → typing
     2. Typewriter types the question at 30ms/char + blinking cursor
     3. 400ms pause → phase: sliding
     4. Spring animates `progress` 0 → playheadPct (stiffness 70, damping 14)
        - `progress` simultaneously drives:
            • waveform clip-path (teal fill expands left→right)
            • playhead `left` position
        → both stay in sync through overshoot, with zero extra state
     5. onComplete → phase: complete
        - pulse marker appears at playhead (2-pulse keyframe, not infinite)
        - result row fades in + slides up 8px → 0
        - "Try another question" button fades in after 0.8s delay
     6. Click "Try another" → presetIdx cycles, sessionKey++, back to typing

   Reduced-motion path:
     All phases skipped; jumps directly to complete state with all content
     visible, no typing/sliding/pulsing. Replay also skips to complete.
───────────────────────────────────────────────────────────── */
export default function DemoPanel() {
  const prefersReduced = useReducedMotion()

  /* ── Scroll trigger ── */
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-120px' })

  /* ── Animation state ── */
  const [phase, setPhase]               = useState<Phase>('idle')
  const [displayedChars, setDisplayedChars] = useState(0)
  /** Incrementing sessionKey forces useEffect re-run even when phase stays 'typing' */
  const [sessionKey, setSessionKey]     = useState(0)

  /* ── Preset tracking ──
     presetIdxRef avoids stale closures inside useEffect without
     adding presetIdx as a dependency (which would cause unwanted re-runs).
  ── */
  const [presetIdx, setPresetIdx] = useState(0)
  const presetIdxRef = useRef(0)
  const currentPreset = PRESETS[presetIdx]

  /* ── Single motionValue drives both waveform clip and playhead ──
     progress: 0 → currentPreset.playheadPct (animated as a spring)
     clipPath:  inset(0 (100-v)% 0 0)   — clips teal overlay from the right
     playheadLeft: `${v}%`              — positions the playhead line
  ── */
  const progress      = useMotionValue(0)
  const clipPath      = useTransform(progress, (v) => `inset(0 ${100 - v}% 0 0)`)
  const playheadLeft  = useTransform(progress, (v) => `${v}%`)

  /* ────────────────────────────────────────────────────────────
     Effect 1 — Scroll-into-view trigger
  ──────────────────────────────────────────────────────────── */
  useEffect(() => {
    if (!isInView) return
    if (prefersReduced) {
      const p = PRESETS[presetIdxRef.current]
      animate(progress, p.playheadPct, { duration: 0 })
      setDisplayedChars(p.question.length)
      setPhase('complete')
    } else {
      setPhase('typing')
    }
  // progress is a stable ref; prefersReduced is read once on mount
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView])

  /* ────────────────────────────────────────────────────────────
     Effect 2 — Typewriter
     Re-runs when phase becomes 'typing' OR when sessionKey increments
     (replay while already in 'typing' phase).
  ──────────────────────────────────────────────────────────── */
  useEffect(() => {
    if (phase !== 'typing') return
    let count = 0
    setDisplayedChars(0)
    const question = PRESETS[presetIdxRef.current].question

    const id = setInterval(() => {
      count++
      setDisplayedChars(count)
      if (count >= question.length) {
        clearInterval(id)
        setTimeout(() => setPhase('sliding'), 400)
      }
    }, 30)

    return () => clearInterval(id)
  // sessionKey in deps ensures restart on replay even if phase stays 'typing'
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, sessionKey])

  /* ────────────────────────────────────────────────────────────
     Effect 3 — Waveform spring slide
     Animates `progress` with spring (stiffness 70, damping 14, mass 1)
     → slight overshoot then settle, matching the brief.
     onComplete transitions to 'complete'.
  ──────────────────────────────────────────────────────────── */
  useEffect(() => {
    if (phase !== 'sliding') return
    const target = PRESETS[presetIdxRef.current].playheadPct

    if (prefersReduced) {
      animate(progress, target, { duration: 0 })
      setPhase('complete')
      return
    }

    const controls = animate(progress, target, {
      type:      'spring',
      stiffness: 70,
      damping:   14,
      mass:      1,
      onComplete: () => setPhase('complete'),
    })

    return () => controls.stop()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, sessionKey])

  /* ────────────────────────────────────────────────────────────
     Effect 4 — Reset progress to 0 at the start of each session.
     Runs after Effect 2/3 cleanups (interval cleared, spring stopped),
     so there's no race with leftover animation state.
  ──────────────────────────────────────────────────────────── */
  useEffect(() => {
    if (sessionKey === 0) return // Don't reset on initial mount
    animate(progress, 0, { duration: 0 })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionKey])

  /* ────────────────────────────────────────────────────────────
     Replay handler
  ──────────────────────────────────────────────────────────── */
  const handleReplay = useCallback(() => {
    const next = (presetIdxRef.current + 1) % PRESETS.length
    presetIdxRef.current = next
    setPresetIdx(next)
    setSessionKey((k) => k + 1) // triggers effects 2, 3, 4 to reset

    if (prefersReduced) {
      const p = PRESETS[next]
      animate(progress, p.playheadPct, { duration: 0 })
      setDisplayedChars(p.question.length)
      setPhase('complete')
    } else {
      setDisplayedChars(0)
      setPhase('typing')
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced])

  /* ────────────────────────────────────────────────────────────
     Derived render values
  ──────────────────────────────────────────────────────────── */
  const typedText  = currentPreset.question.slice(0, displayedChars)
  const showCursor = phase === 'typing'
  const showResult = phase === 'complete'

  /* ────────────────────────────────────────────────────────────
     Render
  ──────────────────────────────────────────────────────────── */
  return (
    <div
      ref={containerRef}
      id="demo-slot"
      className="mt-20 md:mt-24 w-full max-w-3xl mx-auto rounded-2xl
                 bg-surfaceDark shadow-2xl overflow-hidden ring-1 ring-white/[0.06]"
    >
      <div className="p-6 md:p-8">

        {/* ── Player header ──────────────────────────────────── */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 text-muted">
            <VideoFileIcon />
            <span className="font-mono text-[0.58rem] tracking-wide">
              lecture_03_transformers.mp4
            </span>
          </div>
          <span className="font-mono text-[0.58rem] text-muted/60">1:28:45</span>
        </div>

        {/* ── Waveform + playhead ─────────────────────────────── */}
        <div className="relative h-14 mb-1">

          {/* Base layer — all bars in muted white */}
          <div className="absolute inset-0 flex items-center gap-[2.5px]">
            {WAVEFORM.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-full bg-white/[0.10]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          {/*
            Teal overlay — identical bars, clipped from the right by clipPath.
            clipPath = inset(0 (100-v)% 0 0) → left (100-v)% is revealed.
            Both sets of bars share the same flex distribution so they align.
          */}
          <motion.div
            className="absolute inset-0 flex items-center gap-[2.5px]"
            style={{ clipPath }}
          >
            {WAVEFORM.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-full bg-teal/55"
                style={{ height: `${h}%` }}
              />
            ))}
          </motion.div>

          {/* Playhead line — driven by the same `progress` motionValue */}
          <motion.div
            id="demo-playhead"
            className="absolute top-0 bottom-0 w-[1.5px] bg-teal z-10"
            style={{ left: playheadLeft }}
          >
            {/* Diamond cap */}
            <span
              aria-hidden="true"
              className="absolute -top-[3px] left-1/2 -translate-x-1/2
                         w-[7px] h-[7px] bg-teal rotate-45 block"
            />
          </motion.div>

          {/*
            Pulse marker — appears when spring settles (phase === 'complete').
            Keyframe: pop in → pulse ×2 → hold steady.
            repeat: not used; the keyframe array itself encodes 2 pulses.
            key includes sessionKey so it re-mounts on each replay.
          */}
          <AnimatePresence>
            {showResult && !prefersReduced && (
              <motion.div
                key={`pulse-${sessionKey}`}
                className="absolute top-1/2 w-3.5 h-3.5 rounded-full bg-teal/80 z-20"
                style={{ left: playheadLeft, x: '-50%', y: '-50%' }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale:   [0, 1.9, 1, 1.5, 1],
                  opacity: [0, 0.9, 1, 0.7, 1],
                }}
                transition={{
                  duration: 1.4,
                  times:    [0, 0.2, 0.45, 0.7, 1],
                  ease:     'easeOut',
                }}
              />
            )}
          </AnimatePresence>
        </div>

        {/* ── Timeline labels ─────────────────────────────────── */}
        <div className="flex justify-between mb-5 px-px">
          {['0:00', '30:00', '1:00:00', '1:28:45'].map((t) => (
            <span key={t} className="font-mono text-[0.48rem] text-muted/45 leading-none">
              {t}
            </span>
          ))}
        </div>

        {/* Hairline divider */}
        <div className="h-px bg-white/[0.06] mb-5" />

        {/* ── Chat input ──────────────────────────────────────── */}
        <div
          id="demo-input"
          className="flex items-center gap-3 bg-white/[0.05] border border-white/[0.08]
                     rounded-full px-5 py-[0.7rem] mb-5"
        >
          <div className="flex-1 font-body text-sm min-h-[1.25rem] flex items-center">
            {phase === 'idle' ? (
              <span className="text-white/25 italic">
                Ask anything about this video…
              </span>
            ) : (
              <span className="text-white/80">
                {typedText}
                {showCursor && (
                  // Blinking cursor — keyed to sessionKey so it resets on replay
                  <motion.span
                    key={`cursor-${sessionKey}`}
                    aria-hidden="true"
                    className="inline-block w-[1.5px] h-[1em] bg-white/60 ml-px align-middle"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
                  />
                )}
              </span>
            )}
          </div>

          <button
            aria-label="Send query"
            id="demo-send"
            className="w-8 h-8 rounded-full bg-teal flex items-center justify-center
                       shrink-0 transition-opacity hover:opacity-80"
          >
            <SendIcon />
          </button>
        </div>

        {/* ── Result row — fades in + slides up as playhead lands ─ */}
        <AnimatePresence mode="wait">
          {showResult && (
            <motion.div
              key={`result-${sessionKey}`}
              id="demo-result"
              className="flex items-start gap-3 px-1"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {/* Live indicator dot */}
              <div className="relative w-2.5 h-2.5 mt-[3px] shrink-0">
                <span className="absolute inset-0 rounded-full bg-teal animate-ping opacity-50" />
                <span className="relative block w-2.5 h-2.5 rounded-full bg-teal" />
              </div>

              {/* Timestamp + caption */}
              <p className="font-mono text-sm leading-relaxed">
                <span className="text-amber font-medium">
                  {currentPreset.timestamp} —&nbsp;
                </span>
                <span className="text-white/60">
                  "{currentPreset.caption}"
                </span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── "Try another question" ghost button ─────────────── */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              key={`replay-${sessionKey}`}
              className="flex justify-center mt-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.8, duration: 0.35 }}
            >
              <button
                id="demo-try-another"
                onClick={handleReplay}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                           border border-teal/40 text-teal text-xs font-mono font-medium
                           bg-transparent hover:bg-teal/[0.08] transition-colors duration-150
                           focus-visible:outline-offset-2"
              >
                Try another question
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M2 6h8M7 3l3 3-3 3"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
