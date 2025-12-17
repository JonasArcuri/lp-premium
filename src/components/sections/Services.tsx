import { Section } from '@/components/ui/Section'
import { StackIcons } from '@/components/widgets/StackIcons'
import { siteContent } from '@/content/site'

export function Services() {
  return (
    <Section id="servicos">
      <div className="space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2>{siteContent.services.title}</h2>
          <p className="text-lg text-muted">{siteContent.services.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.services.items.map((service, index) => (
            <div
              key={index}
              className="bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg p-8 space-y-4 hover:border-[var(--border-hover)] transition-colors"
            >
              <h3 className="text-2xl font-semibold">{service.title}</h3>
              <p className="text-muted">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <h3 className="text-2xl font-semibold text-center">
            Tecnologias que dominamos
          </h3>
          <StackIcons />
        </div>
      </div>
    </Section>
  )
}

