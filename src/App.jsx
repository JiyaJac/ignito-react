import CursorReveal from './components/CursorReveal.jsx'
import Starfield from './components/Starfield.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Events from './components/Events.jsx'
import Competitions from './components/Competitions.jsx'
import Timeline from './components/Timeline.jsx'
import Speakers from './components/Speakers.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="bg-void text-starwhite font-body antialiased grain relative min-h-screen">
      <CursorReveal />
      <Starfield />
      <Navbar />
      <Hero />
      <About />
      <Events />
      <Competitions />
      <Timeline />
      <Speakers />
      <Contact />
      <Footer />
    </div>
  )
}