import { FolderGit2 } from 'lucide-react'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { useLanguage } from '../../hooks/useLanguage'
import { GithubIcon } from '../ui/BrandIcons'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  const { t } = useLanguage()

  return (
    <Section id="projetos" index={5} title={t.projects.title}>
      {projects.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.id} delay={i * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ul>
      ) : (
        <Reveal className="relative overflow-hidden rounded-2xl border border-dashed border-line bg-canvas-2/50 px-6 py-14 text-center sm:px-12 sm:py-16">
          <div aria-hidden="true" className="projects-grid absolute inset-0 -z-0" />
          <div className="relative mx-auto max-w-xl">
            <span className="mx-auto grid size-12 place-items-center rounded-xl bg-accent/10 text-accent-soft ring-1 ring-accent/20">
              <FolderGit2 size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-tight text-fg">{t.projects.emptyTitle}</h3>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.projects.emptyText}</p>
            <ButtonLink href={profile.links.github} variant="secondary" external className="mt-8">
              <GithubIcon size={16} />
              {t.projects.emptyCta}
            </ButtonLink>
          </div>
        </Reveal>
      )}
    </Section>
  )
}
