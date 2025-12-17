import { Section } from '@/components/ui/Section'
import Link from 'next/link'

export const metadata = {
  title: 'Política de Privacidade | Steck',
  description: 'Política de privacidade e proteção de dados da Steck',
}

export default function PrivacyPage() {
  return (
    <Section className="min-h-screen pt-32">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-4">Política de Privacidade</h1>
          <p className="text-muted">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
        </div>

        <div className="space-y-6 text-muted">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              1. Informações que Coletamos
            </h2>
            <p>
              A Steck respeita sua privacidade. Quando você entra em contato conosco via WhatsApp ou e-mail, podemos coletar informações como nome, e-mail, telefone e mensagens que você nos enviar.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              2. Como Usamos suas Informações
            </h2>
            <p>
              Utilizamos as informações coletadas exclusivamente para responder suas solicitações, fornecer nossos serviços e melhorar nossa comunicação com você.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              3. Compartilhamento de Dados
            </h2>
            <p>
              Não compartilhamos suas informações pessoais com terceiros, exceto quando necessário para prestação de serviços ou por exigência legal.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              4. Seus Direitos (LGPD)
            </h2>
            <p>
              De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2 mt-2">
              <li>Acessar seus dados pessoais</li>
              <li>Corrigir dados incompletos ou desatualizados</li>
              <li>Solicitar exclusão de dados</li>
              <li>Revogar consentimento</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              5. Contato
            </h2>
            <p>
              Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato conosco através do WhatsApp ou e-mail disponível no site.
            </p>
          </section>
        </div>

        <div className="pt-8">
          <Link
            href="/"
            className="text-[var(--primary)] hover:underline"
          >
            ← Voltar ao início
          </Link>
        </div>
      </div>
    </Section>
  )
}

