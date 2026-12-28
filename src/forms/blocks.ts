import type { Block, Field } from 'payload'

/** Fields that every form builder block shares, laid out like the plugin's own. */
const common = (extra: Field[] = []): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'name',
        type: 'text',
        required: true,
        label: 'Name (lowercase, no special characters)',
        admin: { width: '50%' },
      },
      { name: 'label', type: 'text', label: 'Label', admin: { width: '50%' } },
    ],
  },
  { name: 'width', type: 'number', label: 'Field width (percentage)', admin: { description: '100 fills the row; 50 or less shares it.' } },
  ...extra,
  { name: 'required', type: 'checkbox', label: 'Required' },
]

export const Phone: Block = {
  slug: 'phone',
  labels: { singular: 'Phone', plural: 'Phone fields' },
  fields: common(),
}

export const DateBlock: Block = {
  slug: 'date',
  labels: { singular: 'Date', plural: 'Date fields' },
  fields: common([{ name: 'futureOnly', type: 'checkbox', label: 'Today or later only' }]),
}

export const Time: Block = {
  slug: 'time',
  labels: { singular: 'Time', plural: 'Time fields' },
  fields: common(),
}

export const DestinationBlock: Block = {
  slug: 'destination',
  labels: { singular: 'Destination', plural: 'Destination fields' },
  fields: common(),
}
