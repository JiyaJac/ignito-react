import Countdown from './Countdown.jsx'

export default function Hero() {
  return (
    <section id="home" className="relative z-10 min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-[1.2fr_.8fr] gap-14 items-center">
        <div>
          <div className="reveal in inline-flex items-center gap-2 mono-tag text-xs text-cyan border border-cyan/25 bg-cyan/5 px-3 py-1.5 rounded-full mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulseRing" />
            MISSION IGNITO &nbsp;//&nbsp; 17-19 OCT 2026 &nbsp;//&nbsp; Model Engineering college, KOCHI
          </div>

          <h1 className="reveal in font-display font-semibold leading-[0.95] text-[13vw] sm:text-6xl lg:text-7xl xl:text-[5.6rem] text-gradient">
            IGNITE.
            <br />
            ORBIT.
            <br />
            TRANSCEND.
          </h1>

          <p className="reveal in mt-7 text-mist text-base sm:text-lg max-w-lg leading-relaxed">
            IGNITO is the annual techfest where builders, dreamers, and engineers leave orbit together — three days
            of hackathons, robotics, talks, and competitions themed around one destination: space.
          </p>

          <div className="reveal in mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-cyan text-void font-display font-semibold px-7 py-3.5 rounded-full hover:bg-white transition-colors"
            >
              Register for Launch
            </a>
            <a
              href="#events"
              className="border border-white/15 font-display font-semibold px-7 py-3.5 rounded-full hover:bg-white/5 transition-colors"
            >
              View Mission Log
            </a>
          </div>
        </div>

        <div className="reveal in glass card-glow rounded-2xl border border-white/10 p-6 sm:p-7 animate-floaty">
          <p className="mono-tag text-xs text-mist mb-5 flex items-center justify-between">
            <span>T-MINUS TO LIFTOFF</span>
            <span className="text-cyan">● LIVE</span>
          </p>
          <Countdown />
          <div className="orbit-line my-6" />
          <div className="flex justify-between mono-tag text-xs text-mist">
            <span>LAT 09°55′N</span>
            <span>LONG 76°20′E</span>
          </div>
        </div>
      </div>
    </section>
  )
}
