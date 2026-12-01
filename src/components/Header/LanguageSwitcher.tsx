import { useLanguage } from '../../hooks/useLanguage'
import type { Language } from '../../types'

const options: { value: Language; short: string; label: string; htmlLang: string }[] = [
  { value: 'pt', short: 'PT', label: 'Português', htmlLang: 'pt-BR' },
  { value: 'en', short: 'EN', label: 'English', htmlLang: 'en' },
]

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()
  const activeIndex = options.findIndex((option) => option.value === language)

  return (
    <div
      role="group"
      aria-label={t.header.languageGroup}
      className="relative grid grid-cols-2 rounded-lg border border-line bg-canvas-2/80 p-0.5"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-md bg-surface ring-1 ring-line transition-transform duration-300 ease-out"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {options.map((option) => {
        const active = option.value === language
        return (
          <button
            key={option.value}
            type="button"
            lang={option.htmlLang}
            aria-label={option.label}
            aria-pressed={active}
            onClick={() => setLanguage(option.value)}
            className={`relative z-10 rounded-md px-2.5 py-1.5 font-mono text-xs font-medium transition-colors duration-200 ${
              active ? 'text-fg' : 'text-muted hover:text-fg'
            }`}
          >
            {option.short}
          </button>
        )
      })}
    </div>
  )
}
