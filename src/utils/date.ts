import type { Language } from '../types'

const locales: Record<Language, string> = { pt: 'pt-BR', en: 'en-US' }

/** Converte "AAAA-MM" em ano e mês (1 a 12). */
function parseYearMonth(value: string) {
  const [year, month] = value.split('-').map(Number)
  return { year, month }
}

/** Meses completos entre o início ("AAAA-MM") e o fim (ou a data atual). */
export function monthsBetween(start: string, end?: string, now: Date = new Date()) {
  const from = parseYearMonth(start)
  const to = end ? parseYearMonth(end) : { year: now.getFullYear(), month: now.getMonth() + 1 }
  return Math.max(0, (to.year - from.year) * 12 + (to.month - from.month))
}

/** "agosto de 2025" → "Agosto de 2025" / "August 2025". */
export function formatMonthYear(value: string, lang: Language) {
  const { year, month } = parseYearMonth(value)
  const text = new Intl.DateTimeFormat(locales[lang], {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)))
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** 16 meses → "1 ano e 4 meses" / "1 year and 4 months". */
export function formatDuration(totalMonths: number, lang: Language) {
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  const words =
    lang === 'pt'
      ? { year: ['ano', 'anos'], month: ['mês', 'meses'], and: 'e', lessThanMonth: 'Menos de 1 mês' }
      : { year: ['year', 'years'], month: ['month', 'months'], and: 'and', lessThanMonth: 'Less than 1 month' }

  const parts: string[] = []
  if (years > 0) parts.push(`${years} ${words.year[years === 1 ? 0 : 1]}`)
  if (months > 0) parts.push(`${months} ${words.month[months === 1 ? 0 : 1]}`)
  return parts.length > 0 ? parts.join(` ${words.and} `) : words.lessThanMonth
}
