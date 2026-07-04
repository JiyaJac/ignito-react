import { useEffect, useRef } from 'react'


export default function useReveal(deps = []) {
  const containerRef = useRef(null)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const targets = root.classList.contains('reveal') ? [root, ...root.querySelectorAll('.reveal')] : root.querySelectorAll('.reveal')

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, deps)

  return containerRef
}
