import type { Localized } from '../types'

export interface Education {
  id: string
  course: Localized
  institution: string
  completionYear: number
}

export const education: Education[] = [
  {
    id: 'unip-cc',
    course: { pt: 'Ciência da Computação', en: 'Computer Science' },
    institution: 'Universidade Paulista (UNIP)',
    completionYear: 2026,
  },
]
