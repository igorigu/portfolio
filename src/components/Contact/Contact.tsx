import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react'
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { profile } from '../../data/profile'
import { useLanguage } from '../../hooks/useLanguage'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

interface ContactCardProps {
  icon: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>
  label: string
  value: string
  action: string
  href: string
  external?: boolean
  delay?: number
  extra?: ReactNode
}

/** Card inteiro clicável (link esticado), com espaço para uma ação secundária, como copiar. */
function ContactCard({ icon: Icon, label, value, action, href, external, delay, extra }: ContactCardProps) {
  const { t } = useLanguage()
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <Reveal as="li" delay={delay}>
      <div className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface/40 p-6 transition-[border-color,background-color,translate] duration-300 focus-within:border-accent/60 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface/70">
        <div className="flex items-start justify-between gap-4">
          <span className="grid size-10 place-items-center rounded-lg bg-accent/10 text-accent-soft ring-1 ring-accent/20">
            <Icon size={18} aria-hidden={true} />
          </span>
          {extra}
        </div>
        <p className="mt-5 text-sm text-muted">{label}</p>
        <p className="mt-1 break-all text-base font-medium text-fg">{value}</p>
        <a
          href={href}
          {...externalProps}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:text-fg focus-visible:outline-none"
        >
          {action}
          <ArrowUpRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
          {external && <span className="sr-only"> {t.common.newTab}</span>}
        </a>
      </div>
    </Reveal>
  )
}

function CopyEmailButton() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Sem acesso à área de transferência: o link de e-mail continua disponível.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={t.contact.copyEmail}
        title={t.contact.copyEmail}
        className="relative z-10 grid size-9 place-items-center rounded-lg border border-line bg-canvas/60 text-muted transition-colors hover:border-accent/50 hover:text-fg"
      >
        {copied ? (
          <Check size={16} aria-hidden="true" className="text-emerald-400" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? t.contact.copied : ''}
      </span>
    </>
  )
}

export function Contact() {
  const { t, language } = useLanguage()
  const linkedinDisplay = profile.links.linkedin.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
  const githubDisplay = profile.links.github.replace(/^https:\/\//, '')

  return (
    <Section id="contato" index={6} title={t.contact.title} intro={t.contact.text} className="relative">
      <ul className="grid gap-4 md:grid-cols-3">
        <ContactCard
          icon={Mail}
          label={t.contact.emailLabel}
          value={profile.email}
          action={t.contact.emailAction}
          href={`mailto:${profile.email}`}
          // Nova aba: quem usa Gmail ou Outlook no navegador não sai do portfólio.
          external
          extra={<CopyEmailButton />}
        />
        <ContactCard
          icon={LinkedinIcon}
          label="LinkedIn"
          value={linkedinDisplay}
          action={t.contact.linkedinAction}
          href={profile.links.linkedin}
          external
          delay={80}
        />
        <ContactCard
          icon={GithubIcon}
          label="GitHub"
          value={githubDisplay}
          action={t.contact.githubAction}
          href={profile.links.github}
          external
          delay={160}
        />
      </ul>

      <Reveal delay={200}>
        <p className="mt-8 flex items-center gap-2 text-sm text-muted">
          <MapPin size={15} aria-hidden="true" className="text-accent-soft" />
          {t.contact.location} {profile.location[language]}
        </p>
      </Reveal>
    </Section>
  )
}
