import { getPayload } from 'payload'
import { cache } from 'react'
import config from '@payload-config'
import type { School } from '@/payload-types'

export type SchoolItem = Pick<School, 'id' | 'name' | 'city' | 'website'>
export type DestinationItem = {
  name: string
  inSentence: string
  intro: string
  mapKey?: string | null
  collections: { id: number; title: string; description?: string | null; schools: SchoolItem[] }[]
}

const client = cache(() => getPayload({ config }))

export const getSettings = cache(async () => (await client()).findGlobal({ slug: 'site-settings' }))

/** Destinations in their admin order, each with its school collections and schools. */
export const getDestinations = cache(async (): Promise<DestinationItem[]> => {
  const payload = await client()
  const all = { pagination: false, sort: '_order' } as const
  const [destinations, collections] = await Promise.all([
    payload.find({ collection: 'destinations', depth: 0, joins: false, ...all }),
    payload.find({ collection: 'school-collections', depth: 1, ...all }),
  ])
  return destinations.docs.map((d) => ({
    name: d.name,
    inSentence: d.nameInSentence || d.name,
    intro: d.intro,
    mapKey: d.mapKey,
    collections: collections.docs
      .filter((c) => (typeof c.destination === 'object' ? c.destination?.id : c.destination) === d.id)
      .map((c) => ({
        id: c.id,
        title: c.title,
        description: c.description,
        schools: (c.schools ?? []).flatMap((s) => (typeof s === 'object' && s ? [{ id: s.id, name: s.name, city: s.city, website: s.website }] : [])),
      })),
  }))
})

export const getHome = cache(async () => {
  const payload = await client()
  const all = { depth: 0, pagination: false, sort: '_order' } as const
  const [home, services, students, offices] = await Promise.all([
    payload.findGlobal({ slug: 'homepage', depth: 0 }),
    payload.find({ collection: 'services', ...all }),
    payload.find({ collection: 'students', ...all }),
    payload.find({ collection: 'offices', ...all }),
  ])
  return { home, services: services.docs, students: students.docs, offices: offices.docs }
})

// Forms are read as an anonymous visitor, which leaves out the notification email settings.
export const getForm = cache(async (id: number) =>
  (await client()).findByID({ collection: 'forms', id, depth: 0, disableErrors: true, overrideAccess: false }),
)

export const getFormBySlug = cache(async (slug: string) => {
  const { docs } = await (await client()).find({ collection: 'forms', where: { slug: { equals: slug } }, depth: 0, limit: 1, overrideAccess: false })
  return docs[0]
})
