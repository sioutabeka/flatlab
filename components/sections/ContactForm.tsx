'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'
import Button from '@/components/ui/Button'

interface FormData {
  name: string
  email: string
  phone: string
  property_type: string
  message: string
}

interface ContactFormProps {
  t: {
    name: string
    email: string
    phone: string
    property_type: string
    message: string
    submit: string
    success: string
    whatsapp_cta: string
    error_required?: string
    error_email?: string
  }
  whatsappNumber?: string
}

const DEFAULT_WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '971000000000'

export default function ContactForm({ t, whatsappNumber = DEFAULT_WHATSAPP }: ContactFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>()
  const [sent, setSent] = useState(false)

  function onSubmit(data: FormData) {
    // Phase 1 : log to console. Phase 2 will POST to an API route.
    console.log('Form submitted:', data)
    setSent(true)
    reset()
  }

  if (sent) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center text-green-800">
        {t.success}
      </div>
    )
  }

  const errRequired = t.error_required ?? 'Required'
  const errEmail = t.error_email ?? 'Invalid email'

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <input
              {...register('name', { required: true })}
              placeholder={t.name}
              aria-label={t.name}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm text-neutral-900"
            />
            {errors.name && <span className="text-red-500 text-xs mt-1">{errRequired}</span>}
          </div>
          <div>
            <input
              {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
              placeholder={t.email}
              aria-label={t.email}
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm text-neutral-900"
            />
            {errors.email && <span className="text-red-500 text-xs mt-1">{errEmail}</span>}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            {...register('phone')}
            placeholder={t.phone}
            aria-label={t.phone}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm text-neutral-900"
          />
          <input
            {...register('property_type')}
            placeholder={t.property_type}
            aria-label={t.property_type}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm text-neutral-900"
          />
        </div>
        <textarea
          {...register('message', { required: true })}
          placeholder={t.message}
          aria-label={t.message}
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand text-sm resize-none text-neutral-900"
        />
        <Button type="submit" className="w-full">
          {isSubmitting ? '…' : t.submit}
        </Button>
      </form>
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-400 mb-2">{t.whatsapp_cta}</p>
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#25D366] font-medium hover:underline"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          WhatsApp
        </a>
      </div>
    </div>
  )
}
