export interface Case {
  id: string
  title: string
  context: string
  solution: string
  delivery: string
  tags: string[]
}

export const cases: Case[] = [
  {
    id: 'case-1',
    title: 'Plataforma de Gestão B2B',
    context:
      'Empresa de médio porte precisava modernizar seu sistema legado de gestão interna, que limitava crescimento e eficiência operacional.',
    solution:
      'Desenvolvemos uma plataforma web moderna e escalável, com arquitetura microserviços, integrações com sistemas existentes e interface intuitiva.',
    delivery:
      'Sistema em produção com alta disponibilidade, reduzindo tempo de processamento em 60% e melhorando experiência do usuário.',
    tags: ['Web App', 'Microserviços', 'Integrações'],
  },
  {
    id: 'case-2',
    title: 'Automação de Processos com ML',
    context:
      'Startup B2B buscava automatizar análise de documentos e classificação inteligente, reduzindo trabalho manual e erros.',
    solution:
      'Implementamos pipeline de machine learning para processamento de documentos, com modelo de classificação customizado e API robusta.',
    delivery:
      'Solução em produção processando milhares de documentos diariamente, com precisão superior a 95% e redução de custos operacionais.',
    tags: ['Machine Learning', 'Automação', 'API'],
  },
  {
    id: 'case-3',
    title: 'Marketplace B2B com Integrações',
    context:
      'Empresa queria criar marketplace para conectar fornecedores e compradores B2B, com necessidade de múltiplas integrações de pagamento e logística.',
    solution:
      'Construímos plataforma completa com sistema de matchmaking, integrações com gateways de pagamento, APIs de logística e dashboard analítico.',
    delivery:
      'Marketplace operacional conectando centenas de empresas, com transações seguras e experiência fluida para todos os stakeholders.',
    tags: ['Marketplace', 'Integrações', 'E-commerce'],
  },
]

