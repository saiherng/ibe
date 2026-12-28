'use server'

import { getPayload } from 'payload'
import config from '@payload-config'
import { type Errors, isInput, validate } from './validate'

export type SubmitResult = { ok: true } | { ok: false; errors: Errors; message: string }

const failed = (message: string, errors: Errors = {}): SubmitResult => ({ ok: false, errors, message })

/** Saves a visitor's submission. The form builder then sends any emails set up on the form. */
export async function submitForm(formId: number, data: Record<string, unknown>): Promise<SubmitResult> {
  if (!Number.isInteger(formId) || !data || typeof data !== 'object') return failed('Something went wrong. Please try again.')
  // Hidden field that people never see: only bots fill it in. Answer as normal, save nothing.
  if (data._website) return { ok: true }

  const payload = await getPayload({ config })
  try {
    const form = await payload.findByID({ collection: 'forms', id: formId, disableErrors: true })
    if (!form) return failed('This form is no longer available. Please reload the page.')
    const { docs } = await payload.find({ collection: 'destinations', pagination: false, select: { name: true } })
    const fields = form.fields ?? []
    const { errors, values } = validate(fields, data, docs.map((d) => d.name))
    if (Object.keys(errors).length) return failed('Please check the highlighted fields.', errors)

    const first = (type: string) => {
      const name = fields.filter(isInput).find((f) => f.blockType === type)?.name
      return values.find((v) => v.field === name)?.value
    }
    const summary = [first('text'), first('email') ?? first('phone')].filter(Boolean).join(' · ') || form.title
    await payload.create({ collection: 'form-submissions', data: { form: form.id, submissionData: values, summary } })
    return { ok: true }
  } catch (err) {
    payload.logger.error({ err, msg: `Could not save a submission for form ${formId}` })
    return failed('Your request could not be saved. Please try again, or call us.')
  }
}
