import { useEffect, useRef } from 'react'


export default function CursorReveal() {
  const maskRef = useRef(null)

  useEffect(() => {
    const el = maskRef.current
    if (!el) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let raf = null

    function apply() {
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      raf = null
    }

    function handleMove(e) {
      x = e.clientX
      y = e.clientY
      if (!raf) raf = requestAnimationFrame(apply)
    }

    function handleTouch(e) {
      const t = e.touches[0]
      if (!t) return
      x = t.clientX
      y = t.clientY
      if (!raf) raf = requestAnimationFrame(apply)
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('touchmove', handleTouch)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('touchmove', handleTouch)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className="nebula-layer fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />
      <div ref={maskRef} className="void-mask fixed inset-0 z-[1] pointer-events-none" aria-hidden="true" />
    </>
  )
}