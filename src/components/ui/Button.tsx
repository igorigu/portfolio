import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useLanguage } from '../../hooks/useLanguage'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out active:translate-y-px'

const variants: Record<Variant, string> = {
  primary: 'bg-accent-strong text-white hover:bg-accent-deep',
  secondary: 'border border-line bg-surface/60 text-fg hover:border-accent/60 hover:bg-surface',
  ghost: 'text-muted hover:bg-surface/60 hover:text-fg',
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  variant?: Variant
  /** Abre em nova aba com rel seguro e aviso para leitores de tela. */
  external?: boolean
  children: ReactNode
}

export function ButtonLink({
  variant = 'primary',
  external = false,
  className = '',
  children,
  ...props
}: ButtonLinkProps) {
  const { t } = useLanguage()
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...externalProps} {...props}>
      {children}
      {external && <span className="sr-only"> {t.common.newTab}</span>}
    </a>
  )
}
