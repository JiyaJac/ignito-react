import useReveal from '../hooks/useReveal.js'
import { speakers } from '../data.js'

export default function Speakers() {
  const ref = useReveal()

  return (
    <section id="speakers" ref={ref} className="relative z-10 py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="reveal mb-14">
          <p className="mono-tag text-xs text-cyan mb-4">TRANSMISSIONS // SPEAKERS</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl">Voices from the field</h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {speakers.map((s) => (
            <div key={s.name} className="reveal card-glow glass rounded-2xl border border-white/10 p-6 text-center">
              <div
                className="w-16 h-16 mx-auto rounded-full flex items-center justify-center font-display font-semibold text-lg text-void"
                style={{ background: 'linear-gradient(140deg,#7C5CFF,#3FE0D0)' }}
              >
                {s.init}
              </div>
              <h3 className="font-display font-semibold mt-4">{s.name}</h3>
              <p className="text-xs text-mist mt-1">{s.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
