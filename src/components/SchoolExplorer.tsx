'use client'

import { type KeyboardEvent, useRef } from 'react'
import type { DestinationItem, SchoolItem } from '@/lib/data'
import { useChoice } from './Choice'
import { Words } from './Words'

const SchoolList = ({ schools }: { schools: SchoolItem[] }) => (
  <ul>
    {schools.map((s) => (
      <li key={s.id}>
        {s.website ? <a href={s.website}>{s.name}</a> : s.name}
        {s.city && <span>, {s.city}</span>}
      </li>
    ))}
  </ul>
)

export function SchoolExplorer({ heading, destinations }: { heading: string; destinations: DestinationItem[] }) {
  const { tab, setTab, search, setSearch, setDestination } = useChoice()
  const tabs = useRef<HTMLDivElement>(null)

  const pick = (i: number) => {
    const next = (i + destinations.length) % destinations.length
    setTab(next)
    tabs.current?.querySelectorAll('button')[next]?.focus({ preventScroll: true })
  }
  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    pick(tab + step)
  }

  const q = search.trim().toLowerCase()
  const hits = !q ? [] : destinations
    .map((d) => {
      const unique = new Map(d.collections.flatMap((c) => c.schools.map((s) => [s.id, s] as const)))
      return { name: d.name, schools: [...unique.values()].filter((s) => `${s.name} ${s.city ?? ''} ${d.name}`.toLowerCase().includes(q)) }
    })
    .filter((h) => h.schools.length)
  const total = hits.reduce((n, h) => n + h.schools.length, 0)
  const d = destinations[tab]

  return (
    <div className="in">
      <div className="top">
        <div><h2><Words>{heading}</Words></h2></div>
        <label className="s" htmlFor="find">
          Search for a university or college
          <input id="find" type="search" placeholder="Try Toronto, Cambridge or Medical" autoComplete="off" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
      </div>
      <div className="exp">
        <div id="tabs" ref={tabs} role="tablist" aria-label="Study destinations" onKeyDown={onKey}>
          {destinations.map((x, i) => (
            <button key={x.name} id={`t${i}`} type="button" role="tab" aria-controls="panel" tabIndex={i === tab ? 0 : -1} aria-selected={!q && i === tab} onClick={() => pick(i)}>{x.name}</button>
          ))}
        </div>
        <div id="panel" role="tabpanel" aria-live="polite">
          {q ? (
            total ? (
              <>
                <h3>{total} {total === 1 ? 'match' : 'matches'}</h3>
                {hits.map((h) => <div key={h.name}><h4>{h.name}</h4><SchoolList schools={h.schools} /></div>)}
              </>
            ) : (
              <>
                <h3>No match on this list</h3>
                <p>These are only some of the schools we work with. Ask a counselor about the one you have in mind.</p>
                <a className="btn" href="#book">Ask a counselor</a>
              </>
            )
          ) : d ? (
            <>
              <h3>{d.name}</h3>
              <p>{d.intro}</p>
              {d.collections.map((c) => (
                <div key={c.id}>
                  <h4>{c.title}</h4>
                  {c.description && <p><small>{c.description}</small></p>}
                  <SchoolList schools={c.schools} />
                </div>
              ))}
              <a className="btn" href="#book" onClick={() => setDestination(d.name)}>Ask about {d.inSentence}</a>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}
