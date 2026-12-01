import type { Localized } from '../types'

export const profile = {
  name: 'Igor Abreu Nascimento',
  shortName: 'Igor Abreu',
  initials: 'IA',
  role: { pt: 'Analista de Dados', en: 'Data Analyst' } satisfies Localized,
  location: { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' } satisfies Localized,
  email: 'igorabreu.dev@gmail.com',
  links: {
    github: 'https://github.com/igorigu',
    linkedin: 'https://www.linkedin.com/in/igoranascimento/',
  },
} as const
