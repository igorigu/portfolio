import type { LucideIcon } from 'lucide-react'
import { ChartColumn, ChartLine, ChartPie, Code, Database, FileSpreadsheet, Table2, Tags } from 'lucide-react'
import type { Localized } from '../types'

export interface Tool {
  name: string
  icon: LucideIcon
}

export interface SkillCategory {
  id: string
  title: Localized
  description: Localized
  tools: Tool[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'data',
    title: { pt: 'Análise e manipulação de dados', en: 'Data analysis and manipulation' },
    description: {
      pt: 'Consulta, limpeza e transformação de dados para análise.',
      en: 'Querying, cleaning and transforming data for analysis.',
    },
    tools: [
      { name: 'Excel', icon: FileSpreadsheet },
      { name: 'SQL', icon: Database },
      { name: 'Python', icon: Code },
      { name: 'Pandas', icon: Table2 },
    ],
  },
  {
    id: 'viz',
    title: { pt: 'Visualização de dados', en: 'Data visualization' },
    description: {
      pt: 'Dashboards e relatórios para acompanhar resultados.',
      en: 'Dashboards and reports to track results.',
    },
    tools: [
      { name: 'Power BI', icon: ChartColumn },
      { name: 'Looker Studio', icon: ChartPie },
    ],
  },
  {
    id: 'analytics',
    title: { pt: 'Analytics e Marketing Digital', en: 'Analytics and Digital Marketing' },
    description: {
      pt: 'Coleta e mensuração de dados de navegação e de campanhas.',
      en: 'Collecting and measuring website and campaign data.',
    },
    tools: [
      { name: 'Google Analytics 4', icon: ChartLine },
      { name: 'Google Tag Manager', icon: Tags },
    ],
  },
]
