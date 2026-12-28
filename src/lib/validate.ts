import type { Form } from '@/payload-types'

export type FormField = NonNullable<Form['fields']>[number]
export type InputField = Exclude<FormField, { blockType: 'message' }>
export type Errors = Record<string, string>

export const isInput = (field: FormField): field is InputField => field.blockType !== 'message'

const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v)

/** Checks one submission against the form's own fields. Anything the form does not define is dropped. */
export function validate(fields: FormField[], data: Record<string, unknown>, destinations: string[], now = new Date()) {
  const errors: Errors = {}
  const values: { field: string; value: string }[] = []

  for (const field of fields.filter(isInput)) {
    const raw = data[field.name]
    const value = typeof raw === 'string' ? raw.trim() : ''
    const fail = (message: string) => (errors[field.name] = message)

    if (field.blockType === 'checkbox') {
      if (field.required && value !== 'on') fail('Please tick this box.')
      else values.push({ field: field.name, value: value === 'on' ? 'Yes' : 'No' })
      continue
    }
    if (!value) {
      if (field.required) fail('Please fill this in.')
      continue
    }
    if (value.length > (field.blockType === 'textarea' ? 5000 : 500)) {
      fail('This is too long.')
      continue
    }
    switch (field.blockType) {
      case 'email':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) fail('Enter an email address, such as name@example.com.')
        break
      case 'phone':
        if (!/^\+?[\d\s().-]+$/.test(value) || value.replace(/\D/g, '').length < 6) fail('Enter a phone number.')
        break
      case 'number':
        if (!Number.isFinite(Number(value))) fail('Enter a number.')
        break
      case 'date':
        if (!isDate(value)) fail('Enter a date.')
        // The visitor's "today" can be a day behind the server's.
        else if (field.futureOnly && value < new Date(now.getTime() - 864e5).toISOString().slice(0, 10)) fail('Choose today or a later date.')
        break
      case 'time':
        if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) fail('Enter a time.')
        break
      case 'select':
      case 'radio':
        if (!field.options?.some((o) => o.value === value)) fail('Choose one of the options.')
        break
      case 'destination':
        if (!destinations.includes(value)) fail('Choose one of the options.')
        break
    }
    if (!errors[field.name]) values.push({ field: field.name, value })
  }
  return { errors, values }
}
