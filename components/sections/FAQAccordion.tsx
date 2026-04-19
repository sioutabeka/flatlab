'use client'

import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  title: string
  items: FAQItem[]
}

export default function FAQAccordion({ title, items }: FAQAccordionProps) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">{title}</h2>
        <div className="space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.question} className="bg-white rounded-xl overflow-hidden border border-gray-100">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-6 py-4 flex justify-between items-center font-medium text-neutral-900 hover:text-brand transition-colors"
                >
                  {item.question}
                  <span aria-hidden="true" className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                    ▾
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-4 text-sm text-gray-600 leading-relaxed">{item.answer}</div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
