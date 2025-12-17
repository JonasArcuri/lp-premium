export interface FAQ {
  id: string
  question: string
  answer: string
}

export const faqs: FAQ[] = [
  {
    id: 'faq-1',
    question: 'Qual o prazo médio para desenvolvimento de um MVP?',
    answer:
      'O prazo varia conforme complexidade e escopo, mas geralmente entregamos MVPs funcionais em 8-12 semanas. Durante a descoberta, definimos cronograma detalhado e realista para seu projeto.',
  },
  {
    id: 'faq-2',
    question: 'Vocês trabalham com tecnologias específicas?',
    answer:
      'Sim, trabalhamos com as principais stacks modernas (Next.js, React, Node.js, Python, etc.), mas escolhemos a tecnologia ideal para cada projeto. Priorizamos o que faz mais sentido para seu negócio, não apenas o que é mais popular.',
  },
  {
    id: 'faq-3',
    question: 'Como funciona o processo de contratação?',
    answer:
      'Iniciamos com uma conversa para entender suas necessidades. Em seguida, apresentamos proposta técnica e comercial detalhada. Após aprovação, começamos pela fase de descoberta e arquitetura.',
  },
  {
    id: 'faq-4',
    question: 'Vocês oferecem suporte pós-entrega?',
    answer:
      'Sim, oferecemos planos de suporte e manutenção contínua. Também podemos evoluir o produto conforme suas necessidades mudam. A parceria não termina na entrega.',
  },
  {
    id: 'faq-5',
    question: 'Trabalham com projetos de integração complexa?',
    answer:
      'Sim, temos expertise em integrações complexas entre sistemas legados e modernos, APIs de terceiros, automações e fluxos de dados. Fazemos parte do nosso serviço "Sob medida".',
  },
  {
    id: 'faq-6',
    question: 'Como garantem a qualidade do código?',
    answer:
      'Aplicamos boas práticas desde o início: code reviews, testes automatizados, documentação, arquitetura limpa e padrões de código. Qualidade não é opcional, é padrão.',
  },
  {
    id: 'faq-7',
    question: 'Vocês trabalham com equipes internas?',
    answer:
      'Sim, trabalhamos em parceria com equipes internas, oferecendo expertise complementar, mentoria técnica ou assumindo partes específicas do projeto. Flexibilidade é fundamental.',
  },
  {
    id: 'faq-8',
    question: 'Qual o investimento médio para um projeto?',
    answer:
      'Cada projeto é único, então o investimento varia conforme escopo, complexidade e prazo. Após entender suas necessidades, apresentamos proposta comercial transparente e detalhada.',
  },
]

