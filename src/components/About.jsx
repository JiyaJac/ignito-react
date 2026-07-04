import useReveal from '../hooks/useReveal.js'

const stats = [
  { value: '6,000+', label: 'PARTICIPANTS', color: 'text-cyan' },
  { value: '40+', label: 'EVENTS & COMPS', color: 'text-violet' },
  { value: '₹12L', label: 'PRIZE POOL', color: 'text-orange' },
  { value: '120+', label: 'PARTNER COLLEGES', color: 'text-starwhite' },
]

export default function About() {
  const ref = useReveal()

  return (
    <section ref={ref} className="relative z-10 py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-12 items-start">
          <div className="reveal">
            <p className="mono-tag text-xs text-violet mb-4">MISSION BRIEFING</p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl leading-tight">
              Three days. One trajectory. <span className="text-cyan">Zero gravity for your ideas.</span>
            </h2>
            <p className="mt-5 text-mist leading-relaxed max-w-md">
              Every October, IGNITO turns campus into a launch site. Engineers, designers, and first-time builders
              arrive with rough ideas and leave with working prototypes, new teammates, and a few sleepless nights
              they'll talk about for years.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {stats.map((s) => (
              <div key={s.label} className="reveal glass card-glow rounded-2xl border border-white/10 p-6">
                <p className={`font-display font-semibold text-3xl sm:text-4xl ${s.color}`}>{s.value}</p>
                <p className="mono-tag text-xs text-mist mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
