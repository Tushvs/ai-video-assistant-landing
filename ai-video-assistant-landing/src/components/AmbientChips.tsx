import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode, CSSProperties } from 'react'

/* ─────────────────────────────────────────────────────────────
   Mini content pieces used inside each chip
───────────────────────────────────────────────────────────── */
function TimestampChip({ time }: { time: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-teal shrink-0" />
      <span className="font-mono text-xs font-medium text-ink">{time}</span>
    </div>
  )
}

function WaveformChip() {
  const bars = [28, 68, 42, 90, 58, 95, 72, 52, 82, 62, 38, 78]
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-[2.5px] h-[18px]">
        {bars.map((h, i) => (
          <span
            key={i}
            className="w-[2px] rounded-full"
            style={{
              height: `${h}%`,
              backgroundColor: 'rgba(22,163,148,0.65)',
            }}
          />
        ))}
      </div>
      <p className="font-mono text-[0.52rem] text-muted tracking-wide leading-none">
        audio signal
      </p>
    </div>
  )
}

function SnippetChip({ text }: { text: string }) {
  return (
    <span className="font-mono text-[0.58rem] text-inkSoft tracking-tight">
      {text}
    </span>
  )
}

/* ─────────────────────────────────────────────────────────────
   Chip config
───────────────────────────────────────────────────────────── */
type ChipDef = {
  id: string
  content: ReactNode
  style: CSSProperties
  yRange: number
  duration: number
  delay: number
}

const CHIPS: ChipDef[] = [
  {
    id: 'chip-ts-1',
    content: <TimestampChip time="00:14:32" />,
    style: { top: '21%', left: '5%', rotate: '-5deg' },
    yRange: 7,
    duration: 4.2,
    delay: 0,
  },
  {
    id: 'chip-waveform',
    content: <WaveformChip />,
    style: { top: '44%', left: '3.5%', rotate: '-3deg' },
    yRange: 5,
    duration: 5.0,
    delay: 0.9,
  },
  {
    id: 'chip-ts-2',
    content: <TimestampChip time="00:47:18" />,
    style: { top: '18%', right: '5%', rotate: '5deg' },
    yRange: 6,
    duration: 4.7,
    delay: 1.3,
  },
  {
    id: 'chip-snippet',
    content: <SnippetChip text="chunk_042.embedding" />,
    style: { top: '42%', right: '3.5%', rotate: '4deg' },
    yRange: 5,
    duration: 3.8,
    delay: 0.5,
  },
]

/* ─────────────────────────────────────────────────────────────
   AmbientChips — only visible at xl+ where there's margin space
   around the max-w-4xl headline block.
   useReducedMotion() → static if user prefers reduced motion.
───────────────────────────────────────────────────────────── */
export default function AmbientChips() {
  const prefersReduced = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none hidden xl:block overflow-hidden"
    >
      {CHIPS.map(({ id, content, style, yRange, duration, delay }) => (
        <motion.div
          key={id}
          style={style}
          className="absolute inline-flex items-center px-3 py-2.5 rounded-lg
                     bg-white/70 backdrop-blur-sm border border-border/70
                     shadow-sm"
          animate={prefersReduced ? {} : { y: [0, -yRange, 0] }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {content}
        </motion.div>
      ))}
    </div>
  )
}
