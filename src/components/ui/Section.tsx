import type { ReactNode } from 'react'
import type { SectionId } from '../../types'
import { Container } from './Container'
import { Reveal } from './Reveal'

interface SectionProps {
  id: SectionId
  index: number
  title: string
  intro?: string
  children: ReactNode
  className?: string
}

/** Estrutura padrão das seções: numeração, título (h2), introdução opcional e conteúdo. */
export function Section({ id, index, title, intro, children, className = '' }: SectionProps) {
  const headingId = `${id}-title`
  return (
    <section id={id} aria-labelledby={headingId} className={`scroll-mt-20 py-20 sm:py-28 ${className}`}>
      <Container>
        <Reveal as="header" className="mb-10 max-w-2xl sm:mb-14">
          <p className="mb-4 flex items-center gap-3 font-mono text-xs text-accent-soft" aria-hidden="true">
            <span>{String(index).padStart(2, '0')}</span>
            <span className="h-px w-10 bg-line" />
          </p>
          <h2 id={headingId} className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
        </Reveal>
        {children}
      </Container>
    </section>
  )
}
