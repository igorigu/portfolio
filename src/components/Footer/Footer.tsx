import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'
import { useLanguage } from '../../hooks/useLanguage'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Container } from '../ui/Container'
import { Monogram } from '../ui/Logo'

export function Footer() {
  const { t, language } = useLanguage()
  const year = new Date().getFullYear()

  const socials = [
    { label: 'LinkedIn', href: profile.links.linkedin, icon: LinkedinIcon },
    { label: 'GitHub', href: profile.links.github, icon: GithubIcon },
  ]

  return (
    <footer className="border-t border-line bg-canvas-2/50">
      <Container className="py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Monogram className="size-10 text-sm" />
            <div>
              <p className="text-sm font-semibold text-fg">{profile.name}</p>
              <p className="text-sm text-muted">{profile.role[language]}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} ${t.common.newTab}`}
                className="grid size-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-accent/50 hover:text-fg"
              >
                <Icon size={17} />
              </a>
            ))}
            <a
              href="#inicio"
              aria-label={t.footer.backToTop}
              title={t.footer.backToTop}
              className="grid size-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-accent/50 hover:text-fg"
            >
              <ArrowUp size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line/70 pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {profile.name}. {t.footer.rights}
          </p>
          <p>{t.footer.credits}</p>
        </div>
      </Container>
    </footer>
  )
}
