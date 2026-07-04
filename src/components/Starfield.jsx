import { useEffect, useRef } from 'react'

export default function Starfield() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let stars = []
    let frameId

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = document.documentElement.scrollHeight
    }

    function initStars() {
      const count = Math.floor((canvas.width * Math.min(canvas.height, window.innerHeight * 2)) / 9000)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        baseAlpha: Math.random() * 0.6 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    function draw(t) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const s of stars) {
        const a = prefersReduced ? s.baseAlpha : s.baseAlpha + Math.sin(t * s.twinkleSpeed + s.phase) * 0.3
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(244,242,237,${Math.max(0, Math.min(1, a))})`
        ctx.fill()
      }
      if (!prefersReduced) frameId = requestAnimationFrame(draw)
    }

    function handleResize() {
      resize()
      initStars()
    }

    resize()
    initStars()
    frameId = requestAnimationFrame(draw)
    if (prefersReduced) draw(0)

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  // z-[2]: sits above the nebula (z-0) and void-mask (z-1) reveal layers,
  // still below page content (z-10), so stars twinkle over the reveal effect.
  return <canvas ref={canvasRef} className="fixed inset-0 z-[2] pointer-events-none" />
}