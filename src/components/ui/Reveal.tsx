import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Atraso da animação em milissegundos, útil para escalonar itens de uma lista. */
  delay?: number
  as?: 'div' | 'li' | 'article' | 'header'
}

/** Fade-in com leve deslocamento quando o elemento entra na tela. */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>()
  const style = delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined

  return (
    <Tag
      // O ref genérico atende qualquer uma das tags permitidas.
      ref={ref as never}
      data-reveal=""
      className={`${inView ? 'is-visible' : ''} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  )
}
