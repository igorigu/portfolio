import type { Localized } from '../types'

export interface Experience {
  id: string
  company: string
  role: Localized
  /** Início no formato AAAA-MM. */
  start: string
  /** Fim no formato AAAA-MM. Ausente quando é o emprego atual. */
  end?: string
  description: Localized
  activities: Localized[]
}

export const experiences: Experience[] = [
  {
    id: 'rm-digital',
    company: 'Rm Digital',
    role: { pt: 'Analista de Dados', en: 'Data Analyst' },
    start: '2025-08',
    description: {
      pt: 'Atuação na área de análise de dados, com foco em campanhas de marketing, extração e tratamento de dados, desenvolvimento de dashboards e relatórios, utilização de ferramentas de análise digital e identificação de oportunidades.',
      en: 'Data analysis work focused on marketing campaigns, data extraction and preparation, dashboard and report development, digital analytics tools and identifying opportunities.',
    },
    activities: [
      { pt: 'Análise de campanhas de marketing', en: 'Marketing campaign analysis' },
      { pt: 'Criação de dashboards e relatórios', en: 'Building dashboards and reports' },
      { pt: 'Extração e tratamento de dados', en: 'Data extraction and cleaning' },
      { pt: 'Utilização de Google Analytics 4', en: 'Working with Google Analytics 4' },
      {
        pt: 'Implementação e gerenciamento de tags com Google Tag Manager',
        en: 'Implementing and managing tags with Google Tag Manager',
      },
      {
        pt: 'Identificação de oportunidades e tendências',
        en: 'Identifying opportunities and trends',
      },
    ],
  },
]
