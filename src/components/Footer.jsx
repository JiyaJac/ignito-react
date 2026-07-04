export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <svg width="22" height="22" viewBox="0 0 30 30" fill="none">
            <circle cx="15" cy="15" r="6" fill="#3FE0D0" />
            <ellipse cx="15" cy="15" rx="13" ry="5" stroke="#7C5CFF" strokeWidth="1.4" />
            <ellipse cx="15" cy="15" rx="13" ry="5" stroke="#7C5CFF" strokeWidth="1.4" transform="rotate(60 15 15)" />
          </svg>
          <span className="font-display font-semibold">
            IGNITO<span className="text-cyan">.</span>
          </span>
        </div>
        <p className="mono-tag text-xs text-mist">© 2026 IGNITO TECHFEST · Model Engineering college, KOCHI</p>
      </div>
    </footer>
  )
}
