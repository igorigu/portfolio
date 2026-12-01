import { highlights } from '../../data/highlights'
import { useLanguage } from '../../hooks/useLanguage'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function About() {
  const { t, language } = useLanguage()

  return (
    <Section id="sobre" index={1} title={t.about.title}>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {t.about.paragraphs.map((paragraph, i) => (
              <p key={i} className={i === 0 ? 'text-fg' : undefined}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={100} className="mt-10">
            <figure className="rounded-xl border border-line bg-canvas-2/70 p-6">
              <figcaption className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">
                {t.about.objectiveLabel}
              </figcaption>
              <blockquote className="mt-3 border-l-2 border-accent pl-4 text-base leading-relaxed text-fg">
                <p>{t.about.objective}</p>
              </blockquote>
            </figure>
          </Reveal>
        </div>

        <div>
          <h3 className="sr-only">{t.about.highlightsLabel}</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {highlights.map(({ id, icon: Icon, title, text }, i) => (
              <Reveal as="li" key={id} delay={i * 60}>
                <div className="h-full rounded-xl border border-line bg-surface/40 p-5 transition-colors duration-300 hover:border-accent/40 hover:bg-surface/70">
                  <span className="grid size-9 place-items-center rounded-lg bg-accent/10 text-accent-soft ring-1 ring-accent/20">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-sm font-semibold text-fg">{title[language]}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text[language]}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
