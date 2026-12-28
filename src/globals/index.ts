import type { GlobalConfig } from 'payload'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  access: { read: () => true },
  admin: { group: 'Content' },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'hero',
          fields: [
            { name: 'heading', type: 'text', required: true },
            { name: 'intro', type: 'textarea', required: true },
            {
              name: 'stats',
              type: 'array',
              maxRows: 4,
              fields: [
                { name: 'value', type: 'number', required: true },
                { name: 'label', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          name: 'schools',
          label: 'Map and schools',
          fields: [
            { name: 'mapHeading', type: 'text', required: true },
            { name: 'mapText', type: 'textarea', required: true },
            { name: 'heading', type: 'text', required: true },
          ],
        },
        {
          name: 'services',
          fields: [
            { name: 'heading', type: 'text', required: true },
            { name: 'text', type: 'textarea', required: true },
          ],
        },
        {
          name: 'quote',
          label: 'Student quote',
          fields: [
            { name: 'text', type: 'textarea', required: true },
            { name: 'name', type: 'text', required: true },
            { name: 'detail', type: 'text' },
          ],
        },
        {
          name: 'about',
          fields: [
            { name: 'heading', type: 'text', required: true },
            { name: 'lead', type: 'textarea', required: true },
            { name: 'mission', type: 'textarea', required: true },
            { name: 'vision', type: 'textarea', required: true },
            {
              name: 'values',
              type: 'array',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'text', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          name: 'events',
          fields: [
            { name: 'heading', type: 'text', required: true },
            { name: 'text', type: 'textarea', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
        {
          name: 'booking',
          label: 'Form',
          fields: [
            { name: 'heading', type: 'text', required: true },
            { name: 'text', type: 'textarea', required: true },
            {
              name: 'form',
              type: 'relationship',
              relationTo: 'forms',
              admin: { description: 'The form shown at the bottom of the homepage. Build forms under Forms.' },
            },
          ],
        },
      ],
    },
  ],
}

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: { read: () => true },
  admin: { group: 'Content' },
  fields: [
    { name: 'welcome', type: 'text', required: true },
    {
      name: 'phones',
      type: 'array',
      fields: [
        { name: 'number', type: 'text', required: true },
        { name: 'dial', type: 'text', required: true, admin: { description: 'With country code and no spaces.' } },
      ],
    },
    { name: 'email', type: 'email', required: true },
    {
      name: 'links',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
