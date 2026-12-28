'use client'

import { useEffect } from 'react'

const clamp = (x: number) => Math.min(1, Math.max(0, x))
const ease = (x: number) => 1 - (1 - x) ** 3
const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)]

/**
 * One loop follows the scroll position and moves the page's own elements.
 * With reduced motion only the progress line and the menu highlight run.
 */
export function ScrollEffects() {
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches
    const head = document.querySelector('header')!
    const hero = document.querySelector<HTMLElement>('.hero')
    const copy = document.querySelector<HTMLElement>('.hero .copy')
    const quote = document.querySelector<HTMLElement>('#students blockquote')
    const two = document.querySelector<HTMLElement>('#about .two')
    const links = all('nav a') as HTMLAnchorElement[]
    const sections = all('section[id],footer[id]')
    const bands = all('#reach,#services,#events')
    const words = calm ? [] : all('#students blockquote .w1')
    const layers = ([['lsun', 0, 170], ['lfar', 0, 64], ['lnear', 0, 28], ['lcloud', -120, 70], ['lplane', 300, -70]] as const)
      .flatMap(([id, x, y]) => { const el = document.getElementById(id); return el ? [{ el, x, y }] : [] })
    let y = scrollY
    let frame = 0

    const draw = () => {
      const goal = scrollY
      y = calm || Math.abs(goal - y) < 0.5 ? goal : y + (goal - y) * 0.16
      const vh = innerHeight
      const top = (e: HTMLElement) => e.getBoundingClientRect().top + goal - y
      // Read everything first, then write.
      const max = document.documentElement.scrollHeight - vh
      const now = sections.filter((e) => top(e) < vh * 0.4).pop()?.id
      const copyHeight = copy?.offsetHeight ?? 1
      const heroHeight = hero?.offsetHeight ?? 1
      const quoteTop = quote ? top(quote) : 0
      const twoTop = two ? top(two) : 0
      const bandTops = bands.map(top)

      head.style.setProperty('--p', String(max > 0 ? clamp(y / max) : 0))
      head.classList.toggle('up', y > 60)
      links.forEach((a) => (a.hash === `#${now}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')))
      if (!calm) {
        if (copy && y < heroHeight + 100) {
          const h = clamp(y / heroHeight)
          copy.style.transform = `translateY(${h * heroHeight * 0.16}px)`
          copy.style.opacity = String(1 - clamp((y - copyHeight * 0.35) / (copyHeight * 0.75)))
          layers.forEach((l) => (l.el.style.transform = `translate(${l.x * h}px,${l.y * h}px)`))
        }
        const lit = clamp((vh * 0.88 - quoteTop) / (vh * 0.5)) * (words.length + 2)
        words.forEach((w, i) => (w.style.opacity = String(0.16 + 0.84 * clamp((lit - i) / 2))))
        if (two) {
          // Mission and vision slide in and meet in the middle.
          const d = (1 - ease(clamp((vh - twoTop) / (vh * 0.5)))) * 16
          ;([...two.children] as HTMLElement[]).forEach((e, i) => (e.style.transform = d ? `translateX(${i ? d : -d}%)` : ''))
        }
        // Dark bands widen to the full page as they arrive.
        bands.forEach((e, i) => {
          const r = 1 - ease(clamp((vh - bandTops[i]) / (vh * 0.45)))
          e.style.clipPath = r ? `inset(0 ${r * 6}% 0 ${r * 6}% round ${r * 48}px ${r * 48}px 0 0)` : ''
        })
      }
      frame = y !== goal ? requestAnimationFrame(draw) : 0
    }
    const kick = () => { frame ||= requestAnimationFrame(draw) }
    addEventListener('scroll', kick, { passive: true })
    addEventListener('resize', kick)
    kick()

    let io: IntersectionObserver | undefined
    const waiting: HTMLElement[] = []
    if (!calm) {
      const timing = { duration: 800, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' } as const
      const shown = { opacity: 1, transform: 'none' }
      io = new IntersectionObserver((entries) => {
        let n = 0
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          io!.unobserve(target)
          if (target.classList.contains('prew')) {
            target.classList.remove('prew')
            ;[...target.children].forEach((w, i) => w.animate([{ opacity: 0.12, transform: 'translateY(.45em)' }, shown], { ...timing, delay: i * 55 }))
          } else {
            target.classList.remove('pre')
            const tilt = target.closest('.tix') ? ' rotate(3deg)' : ''
            target.animate([{ opacity: 0.12, transform: `translateY(48px)${tilt}` }, shown], { ...timing, delay: n++ * 80 })
          }
        }
      }, { rootMargin: '0px 0px -10% 0px' })
      // Only what is still below the screen waits; anything already in view is left alone.
      const wait = (selector: string, name: string) =>
        all(selector).filter((e) => e.getBoundingClientRect().top > innerHeight).forEach((e) => {
          e.classList.add(name)
          waiting.push(e)
          io!.observe(e)
        })
      wait('.band h2:not(#students h2)', 'prew')
      wait('.exp,#services details,.tix li,.vals li,#form,.off>div', 'pre')
    }
    return () => {
      removeEventListener('scroll', kick)
      removeEventListener('resize', kick)
      cancelAnimationFrame(frame)
      io?.disconnect()
      waiting.forEach((e) => e.classList.remove('pre', 'prew'))
    }
  }, [])
  return null
}
