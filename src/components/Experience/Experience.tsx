import { Briefcase, Calendar, CircleCheck, Clock } from 'lucide-react'
import { experiences } from '../../data/experience'
import { useLanguage } from '../../hooks/useLanguage'
import { formatDuration, formatMonthYear, monthsBetween } from '../../utils/date'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Experience() {
  const { t, language } = useLanguage()

  return (
    <Section id="experiencia" index={2} title={t.experience.title} className="bg-canvas-2/40">
      <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-10">
        {experiences.map((job) => {
          const isCurrent = !job.end
          const period = `${formatMonthYear(job.start, language)} – ${
            job.end ? formatMonthYear(job.end, language) : t.experience.present
          }`
          const duration = formatDuration(monthsBetween(job.start, job.end), language)

          return (
            <li key={job.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-7 grid size-3 place-items-center rounded-full bg-accent ring-4 ring-canvas sm:-left-[47px]"
              />
              <Reveal as="article" className="rounded-2xl border border-line bg-surface/50 p-6 sm:p-8">
                <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{job.role[language]}</h3>
                      {isCurrent && (
                        <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent-soft">
                          {t.experience.current}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 flex items-center gap-2 text-base text-muted">
                      <Briefcase size={16} aria-hidden="true" className="text-accent-soft" />
                      {job.company}
                    </p>
                  </div>

                  <dl className="flex flex-col gap-1.5 text-sm text-muted sm:items-end">
                    <div className="flex items-center gap-2">
                      <dt>
                        <Calendar size={15} aria-hidden="true" />
                        <span className="sr-only">{t.experience.periodLabel}</span>
                      </dt>
                      <dd>{period}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <dt>
                        <Clock size={15} aria-hidden="true" />
                        <span className="sr-only">{t.experience.durationLabel}</span>
                      </dt>
                      <dd>{duration}</dd>
                    </div>
                  </dl>
                </header>

                <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted">{job.description[language]}</p>

                <h4 className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">
                  {t.experience.activitiesLabel}
                </h4>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {job.activities.map((activity) => (
                    <li key={activity.pt} className="flex items-start gap-3 text-sm leading-relaxed text-fg/90">
                      <CircleCheck size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-soft" />
                      {activity[language]}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
