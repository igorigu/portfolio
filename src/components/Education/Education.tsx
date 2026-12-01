import { CalendarCheck, GraduationCap } from 'lucide-react'
import { education } from '../../data/education'
import { useLanguage } from '../../hooks/useLanguage'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Education() {
  const { t, language } = useLanguage()

  return (
    <Section id="formacao" index={4} title={t.education.title} className="bg-canvas-2/40">
      <ul className="grid max-w-3xl gap-4">
        {education.map((item) => (
          <Reveal
            as="li"
            key={item.id}
            className="flex flex-col gap-5 rounded-2xl border border-line bg-surface/50 p-6 sm:flex-row sm:items-center sm:p-8"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-soft ring-1 ring-accent/20">
              <GraduationCap size={26} aria-hidden="true" />
            </span>
            <div className="flex-1">
              <h3 className="text-xl font-semibold tracking-tight text-fg">{item.course[language]}</h3>
              <p className="mt-1 text-base text-muted">{item.institution}</p>
            </div>
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-canvas/60 px-3 py-1.5 text-sm text-muted sm:self-center">
              <CalendarCheck size={15} aria-hidden="true" className="text-accent-soft" />
              {t.education.completion}: <span className="font-medium text-fg">{item.completionYear}</span>
            </p>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
