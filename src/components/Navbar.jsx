import { useState } from 'react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#events', label: 'Events' },
  { href: '#competitions', label: 'Competitions' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#speakers', label: 'Speakers' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 group">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className="shrink-0">
              <circle cx="15" cy="15" r="6" fill="#3FE0D0" />
              <ellipse cx="15" cy="15" rx="13" ry="5" stroke="#7C5CFF" strokeWidth="1.4" />
              <ellipse cx="15" cy="15" rx="13" ry="5" stroke="#7C5CFF" strokeWidth="1.4" transform="rotate(60 15 15)" />
            </svg>
            <span className="font-display font-semibold text-lg tracking-wide">
              IGNITO<span className="text-cyan">.</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-9 font-display text-sm tracking-wide text-mist">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav-link hover:text-starwhite transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-cyan text-void font-display font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-white transition-colors"
          >
            Register for Launch
          </a>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-white/10"
          >
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
              <path d="M0 1H18" stroke="#F4F2ED" strokeWidth="1.6" />
              <path d="M0 7H18" stroke="#F4F2ED" strokeWidth="1.6" />
              <path d="M0 13H18" stroke="#F4F2ED" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden glass border-b border-white/5 px-5 py-5 flex flex-col gap-4 font-display text-mist">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex justify-center items-center gap-2 bg-cyan text-void font-semibold text-sm px-5 py-2.5 rounded-full"
          >
            Register for Launch
          </a>
        </div>
      )}
    </header>
  )
}
