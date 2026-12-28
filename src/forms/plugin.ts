import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { DateBlock, DestinationBlock, Phone, Time } from './blocks'

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const isName = /^[a-z][a-z0-9_-]*$/i

export const forms = formBuilderPlugin({
  fields: {
    text: true,
    textarea: true,
    email: true,
    phone: Phone as object,
    select: true,
    radio: true,
    checkbox: true,
    number: true,
    date: false,
    // Registered under another key so that it replaces the plugin's date block, which has no "today or later" setting.
    futureDate: DateBlock as object,
    time: Time as object,
    destination: DestinationBlock as object,
    message: true,
    country: false,
    state: false,
    payment: false,
  },
  formOverrides: {
    admin: {
      group: 'Forms',
      useAsTitle: 'title',
      defaultColumns: ['title', 'slug', 'updatedAt'],
      description: 'Each form has its own page at /forms/its-slug. The homepage form is chosen under Homepage.',
    },
    hooks: {
      beforeValidate: [
        ({ data, originalDoc }) => {
          if (!data) return data
          const source = data.slug || originalDoc?.slug || data.title
          if (source) data.slug = slugify(source)
          return data
        },
      ],
    },
    fields: ({ defaultFields }) => [
      ...defaultFields.map((field) =>
        'name' in field && field.name === 'fields' && field.type === 'blocks'
          ? {
              ...field,
              required: true,
              validate: (value: unknown) => {
                const names = ((value as { name?: string }[] | null) ?? []).flatMap((row) => (row.name ? [row.name] : []))
                const bad = names.find((name) => !isName.test(name))
                if (bad) return `“${bad}” is not a valid field name. Use letters, numbers, - and _, starting with a letter.`
                const twice = names.find((name, i) => names.indexOf(name) !== i)
                if (twice) return `Two fields are named “${twice}”. Each name must be different.`
                return names.length > 0 || 'Add at least one field.'
              },
            }
          : field,
      ),
      {
        name: 'slug',
        type: 'text',
        unique: true,
        index: true,
        admin: { position: 'sidebar', description: 'The form’s address: /forms/slug. Filled in from the title.' },
      },
    ],
  },
  formSubmissionOverrides: {
    // The public site saves through the submitForm action, which checks every value first.
    access: { create: () => false },
    labels: { singular: 'Submission', plural: 'Submissions' },
    admin: { group: 'Forms', useAsTitle: 'summary', defaultColumns: ['summary', 'form', 'createdAt'] },
    fields: ({ defaultFields }) => [
      { name: 'summary', type: 'text', admin: { readOnly: true, position: 'sidebar' } },
      ...defaultFields,
    ],
  },
})
