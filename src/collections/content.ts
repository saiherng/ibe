import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  orderable: true,
  access: { read: () => true },
  admin: { useAsTitle: 'title', group: 'Content' },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea', required: true },
    { name: 'points', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
  ],
}

export const Students: CollectionConfig = {
  slug: 'students',
  orderable: true,
  labels: { singular: 'Student', plural: 'Students' },
  access: { read: () => true },
  admin: { useAsTitle: 'name', group: 'Content', defaultColumns: ['name', 'course', 'school'] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'course', type: 'text', required: true },
    { name: 'school', type: 'text', required: true, admin: { description: 'School and country, as shown on the ticket.' } },
  ],
}

export const Offices: CollectionConfig = {
  slug: 'offices',
  orderable: true,
  access: { read: () => true },
  admin: { useAsTitle: 'city', group: 'Content' },
  fields: [
    { name: 'city', type: 'text', required: true },
    { name: 'address', type: 'textarea', required: true },
    { name: 'phones', type: 'array', fields: [{ name: 'number', type: 'text', required: true }, { name: 'dial', type: 'text', required: true, admin: { description: 'With country code and no spaces, such as +66661151303.' } }] },
    { name: 'note', type: 'text' },
  ],
}
