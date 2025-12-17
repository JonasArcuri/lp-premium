# LP Premium - Steck

Landing page dark premium para o studio B2B Steck, focada em conversão via WhatsApp.

## 🚀 Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 18**

## 📦 Instalação

```bash
# Instalar dependências
pnpm install

# Ou com npm
npm install

# Ou com yarn
yarn install
```

## 🛠️ Comandos

```bash
# Desenvolvimento
pnpm dev

# Build de produção
pnpm build

# Iniciar servidor de produção
pnpm start

# Lint
pnpm lint
```

## 📁 Estrutura do Projeto

```
src/
  app/
    layout.tsx          # Layout principal com SEO
    page.tsx            # Página principal
    privacy/
      page.tsx          # Página de privacidade
    sitemap.ts          # Sitemap gerado automaticamente
  components/
    layout/
      Navbar.tsx        # Navegação fixa com âncoras
      Footer.tsx        # Rodapé com links
    sections/
      Hero.tsx          # Seção hero com CTAs
      WhatIsSteck.tsx   # Sobre a Steck
      Services.tsx      # Serviços oferecidos
      HowWeWork.tsx     # Processo de trabalho
      Clients.tsx       # Clientes (placeholders)
      Cases.tsx         # Cases de sucesso
      FAQ.tsx           # Perguntas frequentes
      FinalCTA.tsx      # CTA final
    ui/
      Button.tsx        # Componente de botão reutilizável
      Container.tsx     # Container responsivo
      Section.tsx       # Wrapper de seção
    widgets/
      CodeTypingWidget.tsx  # Widget de código animado
      StackIcons.tsx        # Ícones de tecnologias
  content/
    site.ts            # Conteúdo do site
    cases.ts           # Cases de sucesso
    faqs.ts            # Perguntas frequentes
  styles/
    tokens.css         # Tokens CSS (paleta e variáveis)
    globals.css        # Estilos globais
  utils/
    whatsapp.ts        # Utilitário para URLs do WhatsApp
public/
  robots.txt           # Configuração de robots
```

## 🎨 Design

- **Paleta Dark Premium**: Tons de verde escuro (#066839 até #212224)
- **Tipografia**: Sistema de fontes do sistema
- **Layout**: Responsivo, mobile-first
- **Acessibilidade**: Suporte a `prefers-reduced-motion`, foco visível, navegação por teclado

## 📱 WhatsApp

Todos os CTAs redirecionam para WhatsApp com mensagem pré-preenchida:
- Número: `5511914998141`
- Mensagem padrão: "Olá! Quero ter um orçamento sem compromisso. Minha dor principal é: _____. Meu nome é _____."

## 🔍 SEO

- Metadata completa (title, description, OG tags)
- Sitemap automático
- Robots.txt configurado
- Estrutura semântica HTML

## ♿ Acessibilidade

- Navegação por teclado funcional
- Foco visível em todos os elementos interativos
- Suporte a `prefers-reduced-motion`
- Headings hierárquicos corretos
- Labels e aria-labels onde necessário

## 🚢 Deploy

O projeto está configurado para deploy na Vercel:

1. Conecte seu repositório à Vercel
2. Configure o build command: `pnpm build`
3. Configure o output directory: `.next`
4. Deploy automático a cada push

## 📝 Notas

- **Placeholders**: Todo conteúdo (clientes, cases, textos) usa placeholders que devem ser substituídos por conteúdo real
- **Sem Backend**: Não há formulários, APIs ou integrações backend
- **Sem Env Vars**: Não são necessárias variáveis de ambiente

## 📄 Licença

Proprietário - Steck Studio

