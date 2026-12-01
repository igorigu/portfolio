import { skillCategories } from '../../data/skills'
import { useLanguage } from '../../hooks/useLanguage'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Skills() {
  const { t, language } = useLanguage()

  return (
    <Section id="habilidades" index={3} title={t.skills.title} intro={t.skills.intro}>
      {/* A categoria com mais ferramentas ocupa a largura toda; as outras dividem a linha de baixo. */}
      <div className="grid gap-4 md:grid-cols-2">
        {skillCategories.map((category, i) => {
          const headingId = `skills-${category.id}`
          const isFeatured = i === 0
          return (
            <Reveal
              as="article"
              key={category.id}
              delay={i * 80}
              className={`flex flex-col rounded-2xl border border-line bg-surface/40 p-6 sm:p-7 ${
                isFeatured ? 'md:col-span-2' : ''
              }`}
            >
              <h3 id={headingId} className="text-lg font-semibold tracking-tight text-fg">
                {category.title[language]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{category.description[language]}</p>

              <ul
                aria-labelledby={headingId}
                className={`mt-6 grid gap-3 sm:grid-cols-2 ${isFeatured ? 'lg:grid-cols-4' : 'md:mt-auto md:pt-6'}`}
              >
                {category.tools.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="group flex items-center gap-3 rounded-xl border border-line bg-canvas/60 p-3 transition-[border-color,background-color,translate] duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-canvas"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-soft ring-1 ring-accent/20 transition-colors duration-300 group-hover:bg-accent/15">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-fg">{name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
