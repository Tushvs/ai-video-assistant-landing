/* SVG Icons for feature cards - consistent line weight (1.5) */
function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-teal group-hover:scale-105 transition-transform duration-150">
      <path d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function TimestampIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-teal group-hover:scale-105 transition-transform duration-150">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function VideoIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-teal group-hover:scale-105 transition-transform duration-150">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 9L15 12L10 15V9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function OpenSourceIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-teal group-hover:scale-105 transition-transform duration-150">
      <path d="M20 7L12 3L4 7M20 7L12 11M20 7V17L12 21M12 11L4 7M12 11V21M4 7V17L12 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Features() {
  const FEATURES = [
    {
      title: 'Semantic search',
      description: 'Finds the moment by meaning across the whole video, not just exact keyword matching.',
      icon: <SearchIcon />,
    },
    {
      title: 'Timestamp-accurate',
      description: 'Get answers with the exact timestamp to jump straight to the moment in the recording.',
      icon: <TimestampIcon />,
    },
    {
      title: 'Any long-form video',
      description: 'Works on lectures, meetings, podcasts, and long-form recordings with ease.',
      icon: <VideoIcon />,
    },
    {
      title: 'Open pipeline',
      description: 'Built on an open stack (Whisper, ChromaDB, LangChain) — zero vendor lock-in.',
      icon: <OpenSourceIcon />,
    },
  ]

  return (
    <section id="features" className="px-6 py-12 pb-24 md:pb-32 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {FEATURES.map((feature, i) => (
          <div
            key={i}
            className="group bg-surface border border-border rounded-xl p-6 md:p-8
                       transition-all duration-150 ease-out hover:-translate-y-[2px] hover:border-teal hover:shadow-sm"
          >
            <div className="mb-5 w-12 h-12 rounded-lg bg-teal/[0.08] border border-teal/20 flex items-center justify-center">
              {feature.icon}
            </div>
            <h3 className="font-display font-bold text-ink text-xl mb-3">
              {feature.title}
            </h3>
            <p className="font-body text-base text-inkSoft leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
