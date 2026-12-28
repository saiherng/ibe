import { getDestinations, getSettings } from '@/lib/data'
import type { Form } from '@/payload-types'
import { FormView } from './FormView'
import { Words } from './Words'

export async function FormSection({ form, heading, text }: { form?: Form | null; heading: string; text?: string }) {
  const [destinations, settings] = await Promise.all([getDestinations(), getSettings()])
  return (
    <section className="band" id="book">
      <div className="in">
        <div className="l">
          <h2><Words>{heading}</Words></h2>
          {text && <p>{text}</p>}
          {!!settings.phones?.length && (
            <p>Would you rather call?{settings.phones.map((p) => <span key={p.id}><br /><a href={`tel:${p.dial}`}>{p.number}</a></span>)}</p>
          )}
        </div>
        {form && <FormView form={form} destinations={destinations.map((d) => d.name)} />}
      </div>
    </section>
  )
}
