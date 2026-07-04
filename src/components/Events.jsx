import useReveal from '../hooks/useReveal.js'
import { events } from '../data.js'

export default function Events() {
  const ref = useReveal()

  return (
    <section id="events" ref={ref} className="relative z-10 py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="mono-tag text-xs text-cyan mb-4">TRAJECTORY // EVENTS</p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl">Chart your course</h2>
          </div>
          <p className="text-mist max-w-sm text-sm">
            Workshops, talks, and experiences docked across all three days — pick your own flight path.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((e) => (
            <div key={e.title} className="reveal card-glow glass rounded-2xl border border-white/10 p-6 flex flex-col">
              <p className="mono-tag text-[11px] text-cyan">{e.coord}</p>
              <h3 className="font-display font-semibold text-lg mt-3">{e.title}</h3>
              <p className="text-sm text-mist mt-2 leading-relaxed flex-1">{e.desc}</p>
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/5">
                <span className="mono-tag text-[10px] text-violet">{e.tag}</span>
                <span className="mono-tag text-[10px] text-mist">{e.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
