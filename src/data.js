export const events = [
  {
    tag: 'HACKATHON',
    coord: 'RA 05h 34m · DEC +22°01′',
    title: 'Orbital Hack',
    desc: '24-hour build sprint. Ship a working prototype before sunrise.',
    meta: '24 hrs · Teams of 4',
  },
  {
    tag: 'TALK SERIES',
    coord: 'RA 06h 45m · DEC -16°42′',
    title: 'AstroVision Talks',
    desc: 'Sessions on propulsion, satellite systems, and space-tech careers.',
    meta: 'Day 2 · Auditorium',
  },
  {
    tag: 'WORKSHOP',
    coord: 'RA 18h 36m · DEC +38°47′',
    title: 'Rover Rumble Workshop',
    desc: 'Build and pilot a rover through a live obstacle terrain.',
    meta: '3 hrs · Hands-on',
  },
  {
    tag: 'EXPO',
    coord: 'RA 20h 41m · DEC +45°17′',
    title: 'VR Voyage',
    desc: 'Walk through immersive VR/AR builds from student and partner teams.',
    meta: 'All day · Open expo',
  },
  {
    tag: 'EXHIBIT',
    coord: 'RA 04h 35m · DEC +16°30′',
    title: "Stargazer's Lab",
    desc: 'Astrophotography exhibit followed by a live telescope viewing night.',
    meta: 'Evening · Rooftop deck',
  },
  {
    tag: 'CONCERT',
    coord: 'RA 05h 55m · DEC +07°24′',
    title: 'Nebula Nights',
    desc: 'Closing night concert to send the festival off in style.',
    meta: 'Day 3 · Main lawn',
  },
]

export const competitions = [
  { title: 'Code Orbit', desc: 'Competitive programming across three escalating rounds.', prize: '₹50,000', team: 'Solo / Duo', level: 'All levels' },
  { title: 'RoboWars: Zero-G', desc: 'Build a combat bot and battle it out in the arena.', prize: '₹75,000', team: 'Teams of 3–5', level: 'Intermediate+' },
  { title: 'Pitch to the Stars', desc: 'Pitch a tech startup idea to a panel of investors.', prize: '₹1,00,000', team: 'Teams of 2–4', level: 'All levels' },
  { title: 'Drone Odyssey', desc: 'Navigate a timed obstacle course under drone pilotage.', prize: '₹40,000', team: 'Solo', level: 'Intermediate' },
  { title: 'Cipher Nebula', desc: 'Capture-the-flag cybersecurity challenge across 4 tracks.', prize: '₹60,000', team: 'Teams of 2–4', level: 'Advanced' },
  { title: 'Astro Quiz Constellation', desc: 'Rapid-fire trivia spanning space history and science.', prize: '₹20,000', team: 'Teams of 2', level: 'All levels' },
]

export const speakers = [
  { name: 'Dr. Meera Kapoor', role: 'Lead Scientist, Aether Space Robotics', init: 'MK' },
  { name: 'Cmdr. Aaron Voss', role: 'Test Pilot, Helios Aerospace', init: 'AV' },
  { name: 'Priya Nair', role: 'Founder, NovaOrbit AI', init: 'PN' },
]

export const timeline = [
  {
    day: 'DAY 01 · 17 OCT',
    phase: 'Ignition',
    color: 'cyan',
    items: [
      '09:00 — Opening ceremony & keynote',
      '11:00 — Orbital Hack kickoff',
      '13:30 — Workshop: Intro to Rocketry Sim',
      '17:00 — Rover Rumble qualifiers',
    ],
  },
  {
    day: 'DAY 02 · 18 OCT',
    phase: 'Orbit',
    color: 'violet',
    items: [
      '09:30 — Competitions in full swing',
      '12:00 — AstroVision Talks',
      '15:00 — VR Voyage expo opens',
      "20:00 — Stargazer's Lab telescope night",
    ],
  },
  {
    day: 'DAY 03 · 19 OCT',
    phase: 'Re-Entry',
    color: 'orange',
    items: [
      '10:00 — Grand finals, all competitions',
      '16:00 — Prize distribution',
      '18:30 — Closing keynote',
      '20:00 — Nebula Nights concert',
    ],
  },
]
