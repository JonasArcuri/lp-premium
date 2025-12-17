import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/utils/whatsapp'

export function FinalCTA() {
  return (
    <Section className="bg-[var(--bg-elevated)]">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2>Pronto para transformar sua ideia em realidade?</h2>
        <p className="text-xl text-muted text-balance">
          Entre em contato e vamos conversar sobre como podemos ajudar seu negócio a crescer.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
            variant="primary"
            ariaLabel="Falar no WhatsApp"
          >
            Falar no WhatsApp
          </Button>
          <Button
            href={buildWhatsAppUrl('Orçamento sem compromisso')}
            variant="outline"
            ariaLabel="Solicitar orçamento sem compromisso"
          >
            Orçamento sem compromisso
          </Button>
        </div>
      </div>
    </Section>
  )
}

