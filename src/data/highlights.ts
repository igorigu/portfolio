import type { LucideIcon } from 'lucide-react'
import { Briefcase, Database, GraduationCap, LayoutDashboard, Lightbulb, Megaphone } from 'lucide-react'
import type { Localized } from '../types'

export interface Highlight {
  id: string
  icon: LucideIcon
  title: Localized
  text: Localized
}

/** Pontos de destaque exibidos ao lado do texto da seção "Sobre mim". */
export const highlights: Highlight[] = [
  {
    id: 'education',
    icon: GraduationCap,
    title: { pt: 'Ciência da Computação', en: 'Computer Science' },
    text: { pt: 'Formação pela Universidade Paulista (UNIP).', en: 'Degree from Universidade Paulista (UNIP).' },
  },
  {
    id: 'role',
    icon: Briefcase,
    title: { pt: 'Analista de Dados', en: 'Data Analyst' },
    text: { pt: 'Na Rm Digital desde agosto de 2025.', en: 'At Rm Digital since August 2025.' },
  },
  {
    id: 'marketing',
    icon: Megaphone,
    title: { pt: 'Dados de marketing', en: 'Marketing data' },
    text: {
      pt: 'Análise de campanhas e de dados de navegação com GA4.',
      en: 'Campaign analysis and website data with GA4.',
    },
  },
  {
    id: 'etl',
    icon: Database,
    title: { pt: 'Extração e tratamento', en: 'Extraction and cleaning' },
    text: {
      pt: 'Preparo os dados para que a análise parta de uma base confiável.',
      en: 'I prepare data so the analysis starts from a reliable base.',
    },
  },
  {
    id: 'dashboards',
    icon: LayoutDashboard,
    title: { pt: 'Dashboards e relatórios', en: 'Dashboards and reports' },
    text: {
      pt: 'Visualizações pensadas para quem precisa decidir.',
      en: 'Visualizations built for the people who need to decide.',
    },
  },
  {
    id: 'decisions',
    icon: Lightbulb,
    title: { pt: 'Apoio à decisão', en: 'Decision support' },
    text: {
      pt: 'Uso dados para identificar oportunidades e tendências.',
      en: 'I use data to spot opportunities and trends.',
    },
  },
]
