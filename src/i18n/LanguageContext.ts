import { createContext } from 'react'
import type { Dictionary } from '../data/translations'
import type { Language } from '../types'

export interface LanguageContextValue {
  language: Language
  t: Dictionary
  setLanguage: (language: Language) => void
  /** Verdadeiro durante a transição suave entre idiomas. */
  isSwitching: boolean
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
