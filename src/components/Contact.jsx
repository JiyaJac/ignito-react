import { useState } from 'react'
import useReveal from '../hooks/useReveal.js'

export default function Contact() {
  const ref = useReveal()
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" ref={ref} className="relative z-10 py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12">
        <div className="reveal">
          <p className="mono-tag text-xs text-violet mb-4">GROUND CONTROL // CONTACT</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-5">Send us a transmission</h2>
          <p className="text-mist mb-8 max-w-md">
            Questions about registration, sponsorship, or logistics — mission control reads every message.
          </p>

          <form className="space-y-4 max-w-md" onSubmit={handleSubmit}>
            <div>
              <label className="mono-tag text-xs text-mist block mb-2">NAME</label>
              <input
                type="text"
                required
                placeholder="Your name"
                className="w-full bg-panel border border-white/10 rounded-lg px-4 py-3 text-sm placeholder:text-mist/50 focus:border-cyan/60 outline-none"
              />
            </div>
            <div>
              <label className="mono-tag text-xs text-mist block mb-2">EMAIL</label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full bg-panel border border-white/10 rounded-lg px-4 py-3 text-sm placeholder:text-mist/50 focus:border-cyan/60 outline-none"
              />
            </div>
            <div>
              <label className="mono-tag text-xs text-mist block mb-2">MESSAGE</label>
              <textarea
                required
                rows={4}
                placeholder="What's on your mind?"
                className="w-full bg-panel border border-white/10 rounded-lg px-4 py-3 text-sm placeholder:text-mist/50 focus:border-cyan/60 outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="bg-cyan text-void font-display font-semibold px-7 py-3.5 rounded-full hover:bg-white transition-colors"
            >
              Transmit message
            </button>
            {sent && (
              <p className="mono-tag text-xs text-cyan pt-2">
                Message received. Ground control will respond within 48 hours.
              </p>
            )}
          </form>
        </div>

        <div className="reveal glass card-glow rounded-2xl border border-white/10 p-8 h-fit">
          <p className="mono-tag text-xs text-mist mb-6">MISSION CONTROL COORDINATES</p>
          <div className="space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <span className="text-cyan mono-tag text-xs pt-0.5">EMAIL</span>
              <span className="text-mist">control@ignito-fest.in</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-cyan mono-tag text-xs pt-0.5">PHONE</span>
              <span className="text-mist">+91 98765 43210</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-cyan mono-tag text-xs pt-0.5">SITE</span>
              <span className="text-mist">Model Engineering college, Kochi, Kerala 682021</span>
            </div>
          </div>
          <div className="orbit-line my-7" />
          <p className="mono-tag text-xs text-mist mb-4">FOLLOW THE MISSION</p>
          <div className="flex gap-3">
            {['◎', 'in', '✕', '▶'].map((icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-cyan/50 hover:text-cyan transition-colors"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
