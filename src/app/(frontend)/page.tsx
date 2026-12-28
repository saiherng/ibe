import type { Metadata } from 'next'
import { ChoiceProvider } from '@/components/Choice'
import { Footer } from '@/components/Footer'
import { FormSection } from '@/components/FormSection'
import { HeroArt } from '@/components/HeroArt'
import { RouteMap } from '@/components/RouteMap'
import { SchoolExplorer } from '@/components/SchoolExplorer'
import { Stat } from '@/components/Stat'
import { Words } from '@/components/Words'
import { WorldMap } from '@/components/WorldMap'
import { getDestinations, getForm, getHome } from '@/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  const { home } = await getHome()
  return { description: home.hero?.intro }
}

export default async function Page() {
  const [{ home, services, students }, destinations] = await Promise.all([getHome(), getDestinations()])
  const { hero, schools, quote, about, events, booking } = home
  // An empty database has no homepage yet.
  if (!hero?.heading) {
    return <section className="band"><div className="in"><h1>No content yet</h1><p>Run <code>npm run seed</code>, or fill in the Homepage in <a href="/admin">the admin</a>.</p></div></section>
  }
  const formId = typeof booking.form === 'object' ? booking.form?.id : booking.form
  const form = formId ? await getForm(formId) : null

  return (
    <ChoiceProvider>
      <section className="hero" id="top">
        <div className="copy">
          <h1>{hero.heading}</h1>
          <p>{hero.intro}</p>
          <div className="acts"><a className="btn" href="#book">Book free counseling</a><a className="btn ghost" href="#destinations">See destinations</a></div>
        </div>
        <HeroArt />
      </section>

      {!!hero.stats?.length && (
        <section className="stats" aria-label="IBE in numbers">
          <div className="in"><dl>{hero.stats.map((s) => <div key={s.id}><dt>{s.label}</dt><Stat value={s.value} /></div>)}</dl></div>
        </section>
      )}

      <section className="band" id="reach">
        <div className="in">
          <div className="hd"><h2><Words>{schools.mapHeading}</Words></h2><p>{schools.mapText}</p></div>
          <RouteMap destinations={destinations}><WorldMap /></RouteMap>
        </div>
      </section>

      <section className="band" id="destinations"><SchoolExplorer heading={schools.heading} destinations={destinations} /></section>

      <section className="band" id="services">
        <div className="in">
          <div className="l"><h2><Words>{home.services.heading}</Words></h2><p>{home.services.text}</p><a className="btn" href="#book">Talk to a counselor</a></div>
          <div>
            {services.map((s, i) => (
              <details key={s.id} open={i === 0}>
                <summary>{s.title}</summary>
                <div>
                  <p>{s.description}</p>
                  {!!s.points?.length && <ul>{s.points.map((p) => <li key={p.id}>{p.text}</li>)}</ul>}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="students">
        <div className="in">
          <h2 style={{ fontSize: 'clamp(20px,2vw,24px)', color: 'var(--red)', marginBottom: 20 }}>From our students</h2>
          <blockquote><Words>{`“${quote.text}”`}</Words></blockquote>
          <p className="by"><strong>{quote.name}</strong>{quote.detail && `, ${quote.detail}`}</p>
          <ul className="tix" id="tix">
            {students.map((t) => (
              <li key={t.id}>
                <div><h3>{t.name}</h3>{t.course}</div>
                <div className="to">
                  <svg viewBox="0 0 48 30" fill="none" stroke="#cf1f2b" strokeWidth="2.6" aria-hidden="true"><path d="M0 22h48M13 28V4M35 28V4M0 18Q10 16 13 5q11 24 22 0 3 11 13 13" /></svg>
                  {t.school}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" id="about">
        <div className="in">
          <h2><Words>{about.heading}</Words></h2>
          <p className="lead">{about.lead}</p>
          <div className="two">
            <div><h3>Our mission</h3><p>{about.mission}</p></div>
            <div><h3>Our vision</h3><p>{about.vision}</p></div>
          </div>
          <h3 className="v">What we hold ourselves to</h3>
          <ul className="vals" id="vals">{about.values?.map((v) => <li key={v.id}><strong>{v.title}</strong>{v.text}</li>)}</ul>
        </div>
      </section>

      <section className="band" id="events">
        <div className="in">
          <div><h2><Words>{events.heading}</Words></h2><p>{events.text}</p></div>
          <a className="btn" href={events.url}>See event details</a>
        </div>
      </section>

      <FormSection form={form} heading={booking.heading} text={booking.text} />
      <Footer />
    </ChoiceProvider>
  )
}
