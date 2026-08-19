import { useState } from 'react'

const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pipeline',     href: '#pipeline' },
  { label: 'Try it',       href: '#try-it' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border">
      <nav
        className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* ── Logo ── */}
        <a
          href="/"
          id="nav-logo"
          className="font-display font-bold text-ink text-2xl tracking-tight shrink-0"
        >
          AI Video Assistant
        </a>

        {/* ── Desktop links ── */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                id={`nav-link-${label.toLowerCase().replace(/\s+/g, '-')}`}
                className="relative group inline-block font-body text-base font-medium text-inkSoft hover:text-ink transition-colors duration-150"
              >
                {label}
                {/*
                  Teal underline that draws in from the left:
                  - scaleX(0) → scaleX(1) on group-hover
                  - transform-origin: left
                  - duration-200 as specified in DESIGN_BRIEF
                */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-px left-0 h-[1.5px] w-full bg-teal rounded-full
                             scale-x-0 origin-left transition-transform duration-200
                             group-hover:scale-x-100"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* ── Desktop CTA ── */}
        <a
          href="#try-it"
          id="nav-cta"
          className="hidden md:inline-flex items-center px-6 py-3 rounded-lg
                     bg-ink text-bg font-body font-semibold text-sm
                     transition-all duration-150
                     hover:-translate-y-px hover:bg-[#0c0f14]
                     focus-visible:outline-offset-2"
        >
          Try it free
        </a>

        {/* ── Mobile hamburger ── */}
        <button
          id="nav-mobile-toggle"
          onClick={() => setOpen(prev => !prev)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          className="md:hidden flex flex-col justify-center gap-[5px] p-2 rounded-md
                     text-inkSoft hover:text-ink transition-colors"
        >
          <span
            className={`block w-5 h-[1.5px] bg-current rounded-full transition-all duration-200
                        ${open ? 'rotate-45 translate-y-[6.5px]' : ''}`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-current rounded-full transition-all duration-200
                        ${open ? 'opacity-0' : ''}`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-current rounded-full transition-all duration-200
                        ${open ? '-rotate-45 -translate-y-[6.5px]' : ''}`}
          />
        </button>
      </nav>

      {/* ── Mobile menu ── */}
      {open && (
        <div
          id="nav-mobile-menu"
          className="md:hidden border-t border-border bg-bg/95 backdrop-blur-md px-6 py-5
                     flex flex-col gap-5"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="font-body text-sm font-medium text-inkSoft hover:text-ink transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="#try-it"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg
                       bg-ink text-bg font-body font-semibold text-sm
                       transition-all duration-150 hover:bg-[#0c0f14]"
          >
            Try it free
          </a>
        </div>
      )}
    </header>
  )
}
