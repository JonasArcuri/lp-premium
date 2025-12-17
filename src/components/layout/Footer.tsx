import Link from 'next/link'
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/utils/whatsapp'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Steck</h3>
            <p className="text-muted text-sm">
              Studio B2B especializado em desenvolvimento premium e soluções sob medida.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#hero"
                  className="text-muted hover:text-foreground transition-colors"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="#servicos"
                  className="text-muted hover:text-foreground transition-colors"
                >
                  Serviços
                </Link>
              </li>
              <li>
                <Link
                  href="#cases"
                  className="text-muted hover:text-foreground transition-colors"
                >
                  Cases
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-muted hover:text-foreground transition-colors"
                >
                  Privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground transition-colors inline-flex items-center gap-2"
                >
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@steck.studio"
                  className="text-muted hover:text-foreground transition-colors"
                >
                  contato@steck.studio
                </a>
              </li>
              <li className="pt-2">
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="text-muted hover:text-foreground transition-colors"
                    aria-label="LinkedIn"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="#"
                    className="text-muted hover:text-foreground transition-colors"
                    aria-label="GitHub"
                  >
                    GitHub
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[var(--border)] text-center text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} Steck. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

