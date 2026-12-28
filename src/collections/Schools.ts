import type { CollectionConfig } from 'payload'

export const Schools: CollectionConfig = {
  slug: 'schools',
  access: { read: () => true },
  defaultSort: 'name',
  admin: {
    useAsTitle: 'name',
    group: 'Schools',
    defaultColumns: ['name', 'destination', 'city', 'website'],
    listSearchableFields: ['name', 'city'],
    description: 'A school appears on the site once it is added to a school collection.',
  },
  fields: [
    { name: 'name', type: 'text', required: true, index: true },
    { name: 'destination', type: 'relationship', relationTo: 'destinations', required: true, index: true },
    { name: 'city', type: 'text' },
    {
      name: 'website',
      type: 'text',
      admin: { description: 'Links the school’s name on the site.' },
      validate: (value: string | null | undefined) =>
        !value || /^https?:\/\/\S+$/.test(value) || 'Enter a full address that starts with https://',
    },
    { name: 'collections', type: 'join', collection: 'school-collections', on: 'schools' },
  ],
}
