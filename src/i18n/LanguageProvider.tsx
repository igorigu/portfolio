import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { translations } from '../data/translations'
import type { Language } from '../types'
import { LanguageContext } from './LanguageContext'

const STORAGE_KEY = 'portfolio-language'
const FADE_DURATION_MS = 180

function isLanguage(value: unknown): value is Language {
  return value === 'pt' || value === 'en'
}

/** Português é o idioma inicial. Uma escolha anterior do visitante é respeitada. */
function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'pt'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isLanguage(stored)) return stored
  } catch {
    // localStorage indisponível (modo privado, cookies bloqueados): segue em português.
  }
  return 'pt'
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)
  const [isSwitching, setIsSwitching] = useState(false)
  const timeoutRef = useRef<number | undefined>(undefined)
  const t = translations[language]

  const setLanguage = useCallback(
    (next: Language) => {
      if (next === language) return
      window.clearTimeout(timeoutRef.current)

      if (prefersReducedMotion()) {
        setLanguageState(next)
        return
      }

      setIsSwitching(true)
      timeoutRef.current = window.setTimeout(() => {
        setLanguageState(next)
        setIsSwitching(false)
      }, FADE_DURATION_MS)
    },
    [language],
  )

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Sem persistência disponível: o idioma vale apenas para esta visita.
    }
  }, [language, t])

  const value = useMemo(() => ({ language, t, setLanguage, isSwitching }), [language, t, setLanguage, isSwitching])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
