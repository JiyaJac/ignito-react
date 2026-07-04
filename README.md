# IGNITO — Space-Themed Techfest Website

A responsive React + Vite + Tailwind CSS site for a fictional techfest, IGNITO, themed around space:
mission-control aesthetic, animated starfield, a live countdown to launch day, and sections for Home,
Events, Competitions, Timeline, Speakers, and Contact.

## Getting started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Starfield.jsx      canvas-based twinkling star background
    Navbar.jsx          fixed nav with mobile menu
    Hero.jsx            headline + live countdown console
    Countdown.jsx        countdown-to-launch logic
    About.jsx            mission briefing + stat cards
    Events.jsx            event cards (dummy data)
    Competitions.jsx      competition cards with prize pool (dummy data)
    Timeline.jsx           3-day schedule
    Speakers.jsx            speaker cards (fictional personas)
    Contact.jsx              contact form + mission control details
    Footer.jsx
  data.js                 all dummy content in one place — edit here first
  hooks/useReveal.js        scroll-reveal IntersectionObserver hook
  index.css                 Tailwind directives + custom effects (glass, glow, gradient text)
  App.jsx
  main.jsx
tailwind.config.js          color/type/animation design tokens
```

## Customizing

- **Dates & venue**: update the launch date in `src/components/Countdown.jsx` and the hero copy in
  `src/components/Hero.jsx`.
- **Events / Competitions / Speakers / Schedule**: all content lives in `src/data.js`.
- **Colors & type**: defined once in `tailwind.config.js` under `theme.extend` (`void`, `deep`, `panel`,
  `violet`, `cyan`, `orange`, `starwhite`, `mist`; fonts `display` = Space Grotesk, `body` = Inter,
  `mono` = JetBrains Mono).

## Notes

- Respects `prefers-reduced-motion` (starfield twinkle and floaty/pulse animations are disabled).
- Fully responsive: stacked single-column layout on mobile, multi-column grids from `sm`/`lg` breakpoints up.
- No external UI libraries — just Tailwind utility classes and a couple of small custom CSS effects.
