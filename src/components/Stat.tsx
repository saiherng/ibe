'use client'

import { useEffect, useRef } from 'react'

const show = (n: number) => n.toLocaleString('en-US')

/** Counts up once when it scrolls into view. The real number is in the served HTML. */
export function Stat({ value }: { value: number }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    let frame = 0
    el.textContent = '0'
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const step = (t: number) => {
        const p = Math.min(1, Math.max(0, t - start) / 1800)
        el.textContent = show(Math.round(value * (1 - (1 - p) ** 3)))
        if (p < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      el.textContent = show(value)
    }
  }, [value])
  return <dd ref={ref}>{show(value)}</dd>
}
