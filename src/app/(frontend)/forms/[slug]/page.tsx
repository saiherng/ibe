import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ChoiceProvider } from '@/components/Choice'
import { Footer } from '@/components/Footer'
import { FormSection } from '@/components/FormSection'
import { getFormBySlug } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getFormBySlug((await params).slug))?.title }
}

/** Every form built in the admin has its own page here. */
export default async function FormPage({ params }: Props) {
  const form = await getFormBySlug((await params).slug)
  if (!form) notFound()
  return (
    <ChoiceProvider>
      <FormSection form={form} heading={form.title} />
      <Footer />
    </ChoiceProvider>
  )
}
