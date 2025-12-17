import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { CodeTypingWidget } from '@/components/widgets/CodeTypingWidget'
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/utils/whatsapp'
import { siteContent } from '@/content/site'

export function Hero() {
  return (
    <Section id="hero" className="min-h-screen flex items-center pt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-balance">{siteContent.hero.headline}</h1>
          <p className="text-xl text-muted text-balance">
            {siteContent.hero.subheadline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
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
        
        <div className="lg:pl-8">
          <CodeTypingWidget />
        </div>
      </div>
    </Section>
  )
}

