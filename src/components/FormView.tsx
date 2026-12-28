'use client'

import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { submitForm } from '@/lib/submitForm'
import { type Errors, type FormField, type InputField, isInput } from '@/lib/validate'
import type { Form } from '@/payload-types'
import { useChoice } from './Choice'

type Props = {
  form: Pick<Form, 'id' | 'fields' | 'submitButtonLabel' | 'confirmationType' | 'confirmationMessage' | 'redirect'>
  destinations: string[]
}

const autoComplete = (field: InputField) =>
  field.blockType === 'email' ? 'email' : field.blockType === 'phone' ? 'tel' : field.name === 'name' ? 'name' : undefined

export function FormView({ form, destinations }: Props) {
  const { destination, setDestination } = useChoice()
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle')
  const [problem, setProblem] = useState('')
  const [today, setToday] = useState<string>()
  const status = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const n = new Date()
    setToday([n.getFullYear(), n.getMonth() + 1, n.getDate()].map((x) => String(x).padStart(2, '0')).join('-'))
  }, [])

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state === 'busy') return
    const el = e.currentTarget
    setState('busy')
    setProblem('')
    setErrors({})
    const result = await submitForm(form.id, Object.fromEntries(new FormData(el))).catch(() => ({
      ok: false as const, errors: {} as Errors, message: 'Your request could not be sent. Check your connection and try again.',
    }))
    if (!result.ok) {
      setErrors(result.errors)
      setProblem(result.message)
      setState('idle')
      const first = (form.fields ?? []).filter(isInput).find((f) => result.errors[f.name])
      if (first) el.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus()
      return
    }
    if (form.confirmationType === 'redirect' && form.redirect?.url) {
      window.location.assign(form.redirect.url)
      return
    }
    el.reset()
    setDestination('')
    setState('done')
    status.current?.scrollIntoView({ block: 'nearest' })
  }

  const control = (field: InputField) => {
    const error = errors[field.name]
    const shared = {
      id: `f-${field.name}`,
      name: field.name,
      required: !!field.required,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `e-${field.name}` : undefined,
    }
    const pickOne = (options: { label: string; value: string }[]) => [
      <option key="" value="">{('placeholder' in field && field.placeholder) || 'Select'}</option>,
      ...options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>),
    ]
    switch (field.blockType) {
      case 'textarea': return <textarea {...shared} defaultValue={field.defaultValue ?? ''} />
      case 'select': return <select {...shared} defaultValue={field.defaultValue ?? ''}>{pickOne(field.options ?? [])}</select>
      case 'destination':
        return <select {...shared} value={destination} onChange={(e) => setDestination(e.target.value)}>{pickOne(destinations.map((d) => ({ label: d, value: d })))}</select>
      case 'date': return <input {...shared} type="date" min={field.futureOnly ? today : undefined} />
      case 'time': return <input {...shared} type="time" />
      case 'phone': return <input {...shared} type="tel" autoComplete={autoComplete(field)} />
      case 'number': return <input {...shared} type="number" step="any" defaultValue={field.defaultValue ?? ''} />
      case 'email': return <input {...shared} type="email" autoComplete={autoComplete(field)} />
      case 'text': return <input {...shared} type="text" autoComplete={autoComplete(field)} defaultValue={field.defaultValue ?? ''} />
      default: return null
    }
  }

  const renderField = (field: FormField, i: number) => {
    if (!isInput(field)) return <div key={field.id ?? i} className="w">{field.message && <RichText data={field.message as SerializedEditorState} />}</div>
    const wide = (field.width ?? 100) > 50 ? 'w' : ''
    const label = field.label || field.name
    const error = errors[field.name] && <span className="err" id={`e-${field.name}`}>{errors[field.name]}</span>
    if (field.blockType === 'checkbox') {
      return (
        <div key={field.id ?? i} className={wide}>
          <label className="check"><input type="checkbox" name={field.name} required={!!field.required} defaultChecked={!!field.defaultValue} />{label}</label>
          {error}
        </div>
      )
    }
    if (field.blockType === 'radio') {
      return (
        <fieldset key={field.id ?? i} className={wide}>
          <legend>{label}</legend>
          {field.options?.map((o) => (
            <label key={o.value} className="check"><input type="radio" name={field.name} value={o.value} required={!!field.required} defaultChecked={field.defaultValue === o.value} />{o.label}</label>
          ))}
          {error}
        </fieldset>
      )
    }
    return <label key={field.id ?? i} htmlFor={`f-${field.name}`} className={wide}><span>{label}</span>{control(field)}{error}</label>
  }

  return (
    <form id="form" onSubmit={onSubmit}>
      {form.fields?.map(renderField)}
      <label className="hp" aria-hidden="true">Leave this empty<input name="_website" tabIndex={-1} autoComplete="off" /></label>
      <div className="w"><button className="btn" type="submit" disabled={state === 'busy'}>{state === 'busy' ? 'Sending…' : form.submitButtonLabel || 'Send'}</button></div>
      <div id="ok" ref={status} className={problem ? 'w bad' : 'w'} role="status">
        {problem || (state === 'done' && (form.confirmationMessage ? <RichText data={form.confirmationMessage as SerializedEditorState} disableContainer /> : 'Thank you. Your answers were sent.'))}
      </div>
    </form>
  )
}
