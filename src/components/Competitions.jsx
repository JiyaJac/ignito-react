import useReveal from '../hooks/useReveal.js'
import { competitions } from '../data.js'

export default function Competitions() {
  const ref = useReveal()

  return (
    <section id="competitions" ref={ref} className="relative z-10 py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="mono-tag text-xs text-orange mb-4">PAYLOAD // COMPETITIONS</p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl">Compete for the prize pool</h2>
          </div>
          <p className="text-mist max-w-sm text-sm">
            ₹12,00,000 across six competitions. Bring a team, bring your best build.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {competitions.map((c) => (
            <div key={c.title} className="reveal card-glow glass rounded-2xl border border-white/10 p-6 flex flex-col">
              <div className="flex items-start justify-between">
                <h3 className="font-display font-semibold text-lg">{c.title}</h3>
                <span className="mono-tag text-sm text-orange">{c.prize}</span>
              </div>
              <p className="text-sm text-mist mt-2 leading-relaxed flex-1">{c.desc}</p>
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/5 mono-tag text-[10px] text-mist">
                <span>{c.team}</span>
                <span>{c.level}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
