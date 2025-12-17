import { Section } from '@/components/ui/Section'
import { siteContent } from '@/content/site'

export function WhatIsSteck() {
  return (
    <Section id="sobre" className="bg-[var(--bg-elevated)]">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2>{siteContent.about.title}</h2>
          <p className="text-lg text-muted text-balance">
            {siteContent.about.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {siteContent.about.values.map((value, index) => (
            <div
              key={index}
              className="bg-[var(--bg)] border border-[var(--border)] rounded-lg p-6 space-y-3"
            >
              <h3 className="text-xl font-semibold">{value.title}</h3>
              <p className="text-muted">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

