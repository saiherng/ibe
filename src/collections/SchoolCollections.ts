import type { CollectionConfig } from 'payload'

/** A titled group of schools within one destination, such as “Top-up degrees” in the UK. */
export const SchoolCollections: CollectionConfig = {
  slug: 'school-collections',
  labels: { singular: 'School collection', plural: 'School collections' },
  orderable: true,
  access: { read: () => true },
  admin: {
    useAsTitle: 'title',
    group: 'Schools',
    defaultColumns: ['title', 'destination', 'schools'],
    description: 'Groups of schools shown under each destination. Drag to reorder. A school can be in several.',
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'destination', type: 'relationship', relationTo: 'destinations', required: true, index: true },
    { name: 'description', type: 'textarea' },
    {
      name: 'schools',
      type: 'relationship',
      relationTo: 'schools',
      hasMany: true,
      admin: { description: 'Only schools in the chosen destination are offered.' },
      filterOptions: ({ data }) => (data?.destination ? { destination: { equals: data.destination } } : true),
    },
  ],
}
