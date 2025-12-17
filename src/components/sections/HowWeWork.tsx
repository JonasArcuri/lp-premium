import { Section } from '@/components/ui/Section'
import { siteContent } from '@/content/site'

export function HowWeWork() {
  return (
    <Section id="processo" className="bg-[var(--bg-elevated)]">
      <div className="space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2>{siteContent.process.title}</h2>
          <p className="text-lg text-muted">{siteContent.process.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteContent.process.steps.map((step, index) => (
            <div
              key={index}
              className="relative space-y-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--primary)] text-white flex items-center justify-center font-bold">
                  {step.number}
                </div>
                <div className="h-px bg-[var(--border)] flex-1 hidden lg:block"></div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-muted">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

