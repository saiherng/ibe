'use client'

import { useState } from 'react'

const links = [
  ['destinations', 'Destinations'],
  ['services', 'Services'],
  ['students', 'Students'],
  ['about', 'About us'],
  ['events', 'Events'],
  ['offices', 'Contact'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header>
      <div className="in">
        <a className="logo" href="/#top">
          <svg viewBox="0 0 48 40" fill="none" stroke="#fff" strokeWidth="2.4" aria-hidden="true"><path d="M3 12v22q12-3 21 3 9-6 21-3V12M3 26h42M15 30V6M33 30V6M3 20Q12 18 15 7q9 24 18 0 3 11 12 13" /></svg>
          <span>Intel-Bridge<br />Education</span>
        </a>
        <nav id="nav" className={open ? 'on' : undefined} onClick={() => setOpen(false)}>
          {links.map(([id, label]) => <a key={id} href={`/#${id}`}>{label}</a>)}
        </nav>
        <a className="btn" href="/#book">Free counseling</a>
        <button id="menu" type="button" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 22 22" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"><path d="M2 5h18M2 11h18M2 17h18" /></svg>
        </button>
      </div>
    </header>
  )
}
