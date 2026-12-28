'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'
import type { DestinationItem } from '@/lib/data'
import { useChoice } from './Choice'

export function RouteMap({ destinations, children }: { destinations: DestinationItem[]; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [picked, setPicked] = useState(-1)
  const { setTab, setDestination } = useChoice()
  const d = destinations[picked]

  // The map draws its routes once, when it scrolls into view.
  useEffect(() => {
    const map = box.current?.querySelector('#map')
    if (!map || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    map.classList.add('wait')
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return
      io.disconnect()
      map.classList.replace('wait', 'go')
    }, { threshold: 0.35 })
    io.observe(map)
    return () => {
      io.disconnect()
      map.classList.remove('wait', 'go')
    }
  }, [])

  useEffect(() => {
    const map = box.current?.querySelector('#map')
    map?.classList.toggle('one', !!d?.mapKey)
    map?.querySelectorAll<SVGElement>('[data-c]').forEach((e) => e.classList.toggle('on', e.dataset.c === d?.mapKey))
  }, [d])

  const count = d ? new Set(d.collections.flatMap((c) => c.schools.map((s) => s.id))).size : 0
  const choose = () => {
    setTab(picked)
    setDestination(d.name)
  }
  return (
    <div ref={box}>
      {children}
      <div id="chips" role="group" aria-label="Show the route to a country">
        {destinations.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === picked} onClick={() => setPicked(i === picked ? -1 : i)}>{x.name}</button>
        ))}
      </div>
      <p id="way" role="status">
        {!d ? 'Choose a country to follow its route.' : count ? (
          <>We list {count} {count === 1 ? 'school' : 'schools'} in {d.inSentence}. <a href="#destinations" onClick={choose}>See the schools</a></>
        ) : (
          <>Ask a counselor which schools in {d.inSentence} fit your plans. <a href="#book" onClick={choose}>Book free counseling</a></>
        )}
      </p>
    </div>
  )
}
