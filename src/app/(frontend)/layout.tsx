import '@fontsource-variable/figtree'
import '@fontsource/gloock'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Header } from '@/components/Header'
import { ScrollEffects } from '@/components/ScrollEffects'
import { getSettings } from '@/lib/data'
import './globals.css'

// Content comes from the database on each request, so edits in the admin show at once.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { default: 'Intel-Bridge Education', template: '%s · Intel-Bridge Education' },
}

export default async function Layout({ children }: { children: ReactNode }) {
  const settings = await getSettings()
  return (
    <html lang="en">
      <body>
        <div className="note">
          <p>
            <span>{settings.welcome}</span>
            {!!settings.phones?.length && (
              <> <i>|</i> <span>Call us at {settings.phones.map((p, i) => <span key={p.id} style={{ display: 'inline' }}>{i ? ', ' : ''}<a href={`tel:${p.dial}`}>{p.number}</a></span>)}</span></>
            )}
          </p>
        </div>
        <Header />
        {children}
        <ScrollEffects />
      </body>
    </html>
  )
}
