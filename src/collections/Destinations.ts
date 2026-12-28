import type { CollectionConfig } from 'payload'

/** Countries drawn on the map. Keys match data-c in WorldMap.tsx. */
export const mapKeys = ['UK', 'USA', 'Canada', 'Switzerland', 'Australia', 'New Zealand', 'Thailand', 'Malaysia', 'Singapore']

export const Destinations: CollectionConfig = {
  slug: 'destinations',
  orderable: true,
  access: { read: () => true },
  admin: {
    useAsTitle: 'name',
    group: 'Schools',
    defaultColumns: ['name', 'mapKey', 'updatedAt'],
    description: 'Study destinations. Drag to change their order on the site.',
  },
  fields: [
    { name: 'name', type: 'text', required: true, unique: true },
    {
      name: 'nameInSentence',
      type: 'text',
      admin: { description: 'Only if it differs inside a sentence, such as “the UK”.' },
    },
    { name: 'intro', type: 'textarea', required: true },
    {
      name: 'mapKey',
      type: 'select',
      label: 'Route on the map',
      options: mapKeys,
      admin: { description: 'Leave empty for a country the map has no route for.' },
    },
    { name: 'schoolCollections', type: 'join', collection: 'school-collections', on: 'destination' },
  ],
}
