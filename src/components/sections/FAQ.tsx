'use client'

import { Section } from '@/components/ui/Section'
import { faqs } from '@/content/faqs'
import { useState } from 'react'

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggleQuestion = (id: string) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <Section id="faq">
      <div className="space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2>Perguntas Frequentes</h2>
          <p className="text-lg text-muted">
            Tire suas dúvidas sobre como trabalhamos
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleQuestion(faq.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[var(--bg-hover)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-expanded={openId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
              >
                <span className="font-semibold pr-4">{faq.question}</span>
                <span
                  className={`text-2xl text-muted transition-transform duration-200 ${
                    openId === faq.id ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  ▼
                </span>
              </button>
              {openId === faq.id && (
                <div
                  id={`faq-answer-${faq.id}`}
                  className="px-6 py-4 border-t border-[var(--border)] text-muted"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

