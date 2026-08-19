export default function FinalCTA() {
  return (
    <section id="try-it" className="px-6 py-24 md:py-32 max-w-4xl mx-auto text-center">
      <h2 className="font-display font-bold text-ink tracking-tight leading-tight text-4xl sm:text-5xl mb-6">
        Ready to stop scrubbing?
      </h2>
      <p className="font-body text-base sm:text-lg text-inkSoft leading-relaxed max-w-xl mx-auto mb-10 md:mb-12">
        Start asking your videos plain-English questions and get timestamped answers in seconds.
      </p>
      
      <a
        href="#try-it"
        id="final-cta"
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
    </section>
  )
}
