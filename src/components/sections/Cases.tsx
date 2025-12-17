import { Section } from '@/components/ui/Section'
import { cases } from '@/content/cases'

export function Cases() {
  return (
    <Section id="cases" className="bg-[var(--bg-elevated)]">
      <div className="space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2>Cases de Sucesso</h2>
          <p className="text-lg text-muted">
            Projetos que transformaram negócios e entregaram resultados reais
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((caseItem) => (
            <div
              key={caseItem.id}
              className="bg-[var(--bg)] border border-[var(--border)] rounded-lg p-8 space-y-6 hover:border-[var(--border-hover)] transition-colors"
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold">{caseItem.title}</h3>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold text-muted mb-1">
                      Contexto
                    </h4>
                    <p className="text-sm text-foreground">{caseItem.context}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-muted mb-1">
                      Solução
                    </h4>
                    <p className="text-sm text-foreground">{caseItem.solution}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-muted mb-1">
                      Entrega
                    </h4>
                    <p className="text-sm text-foreground">{caseItem.delivery}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
                {caseItem.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs font-medium bg-[var(--primary-light)] text-[var(--primary)] rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

