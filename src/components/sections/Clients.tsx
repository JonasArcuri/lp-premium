import { Section } from '@/components/ui/Section'
import { siteContent } from '@/content/site'

export function Clients() {
  // Placeholders genéricos - não inventar marcas reais
  const placeholderClients = [
    'Empresa de Tecnologia',
    'Startup B2B',
    'Corporação Multinacional',
    'Agência Digital',
    'E-commerce Enterprise',
    'Fintech',
  ]

  return (
    <Section id="clientes">
      <div className="space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2>{siteContent.clients.title}</h2>
          <p className="text-lg text-muted">{siteContent.clients.subtitle}</p>
          <p className="text-sm text-muted italic">{siteContent.clients.note}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {placeholderClients.map((client, index) => (
            <div
              key={index}
              className="bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg p-8 flex items-center justify-center text-center hover:border-[var(--border-hover)] transition-colors"
            >
              <span className="text-muted text-sm font-medium">{client}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

