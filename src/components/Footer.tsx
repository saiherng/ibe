import { getHome, getSettings } from '@/lib/data'
import { Words } from './Words'

export async function Footer() {
  const [{ offices }, settings] = await Promise.all([getHome(), getSettings()])
  const count = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][offices.length] ?? offices.length
  return (
    <footer className="band" id="offices">
      <div className="in">
        <h2 style={{ marginBottom: 40 }}><Words>{`Visit us in ${count} ${offices.length === 1 ? 'city' : 'cities'}`}</Words></h2>
        <div className="off">
          {offices.map((o) => (
            <div key={o.id}>
              <h3>{o.city}</h3>
              <p>{o.address}</p>
              {o.phones?.map((p) => <div key={p.id}><a href={`tel:${p.dial}`}>{p.number}</a></div>)}
              {o.note}
            </div>
          ))}
        </div>
        <div className="end">
          <div>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
            {settings.links?.map((l) => <a key={l.id} href={l.url}>{l.label}</a>)}
          </div>
          <span style={{ padding: '8px 0' }}>© {new Date().getFullYear()} Intel-Bridge Education</span>
        </div>
      </div>
    </footer>
  )
}
