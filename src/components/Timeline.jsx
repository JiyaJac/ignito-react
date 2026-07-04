import useReveal from '../hooks/useReveal.js'
import { timeline } from '../data.js'

const dotColor = {
  cyan: 'border-cyan',
  violet: 'border-violet',
  orange: 'border-orange',
}
const textColor = {
  cyan: 'text-cyan',
  violet: 'text-violet',
  orange: 'text-orange',
}

export default function Timeline() {
  const ref = useReveal()

  return (
    <section id="timeline" ref={ref} className="relative z-10 py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="reveal mb-14">
          <p className="mono-tag text-xs text-violet mb-4">FLIGHT PLAN // SCHEDULE</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl">The mission, day by day</h2>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-8 left-0 right-0 orbit-line" />
          <div className="grid md:grid-cols-3 gap-8">
            {timeline.map((d) => (
              <div key={d.day} className="reveal relative">
                <div
                  className={`hidden md:flex w-4 h-4 rounded-full bg-void border-2 ${dotColor[d.color]} absolute -top-6 left-1/2 -translate-x-1/2`}
                />
                <div className="glass card-glow rounded-2xl border border-white/10 p-7 h-full">
                  <p className={`mono-tag text-xs ${textColor[d.color]}`}>{d.day}</p>
                  <h3 className="font-display font-semibold text-xl mt-2 mb-4">{d.phase}</h3>
                  <ul className="space-y-2.5 text-sm text-mist">
                    {d.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
