import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import type { Project } from '../../data/projects'
import { useLanguage } from '../../hooks/useLanguage'
import { GithubIcon } from '../ui/BrandIcons'
import { ButtonLink } from '../ui/Button'

/** Card reutilizável de projeto. Campos ausentes (problema, solução, imagem, links) são omitidos. */
export function ProjectCard({ project }: { project: Project }) {
  const { t, language } = useLanguage()
  const cover = project.images?.[0]
  const headingId = `project-${project.id}`
  const details = [
    { label: t.projects.problem, text: project.problem?.[language] },
    { label: t.projects.solution, text: project.solution?.[language] },
  ].filter((item): item is { label: string; text: string } => Boolean(item.text))

  return (
    <article
      aria-labelledby={headingId}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/40 transition-colors duration-300 hover:border-accent/40"
    >
      {cover && (
        <div className="aspect-[2/1] overflow-hidden border-b border-line bg-canvas-2">
          <img
            src={cover.src}
            alt={cover.alt[language]}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {project.label && (
          <p className="mb-3 flex min-w-0 items-center gap-2 font-mono text-xs text-accent-soft">
            <FolderGit2 size={14} aria-hidden="true" className="shrink-0" />
            <span className="truncate">{project.label}</span>
          </p>
        )}
        <h3 id={headingId} className="text-lg font-semibold tracking-tight text-fg">
          {project.title[language]}
        </h3>
        {project.description[language] && (
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.description[language]}</p>
        )}

        {details.length > 0 && (
          <dl className="mt-5 space-y-4 text-sm leading-relaxed">
            {details.map(({ label, text }) => (
              <div key={label}>
                <dt className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">{label}</dt>
                <dd className="mt-1 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        )}

        {project.technologies.length > 0 && (
          <div className="mt-5">
            <p className="sr-only">{t.projects.technologies}</p>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech} className="rounded-md border border-line bg-canvas/60 px-2.5 py-1 text-xs text-muted">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        )}

        {(project.githubUrl || project.demoUrl) && (
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {project.githubUrl && (
              <ButtonLink href={project.githubUrl} variant="secondary" external className="px-4 py-2.5">
                <GithubIcon size={15} />
                {t.projects.code}
              </ButtonLink>
            )}
            {project.demoUrl && (
              <ButtonLink href={project.demoUrl} variant="ghost" external className="px-4 py-2.5">
                {t.projects.demo}
                <ArrowUpRight size={15} aria-hidden="true" />
              </ButtonLink>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
