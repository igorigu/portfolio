import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { useLanguage } from '../../hooks/useLanguage'
import { GithubIcon } from '../ui/BrandIcons'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { HeroVisual } from './HeroVisual'

export function Hero() {
  const { t, language } = useLanguage()

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex scroll-mt-20 items-center overflow-hidden pb-24 pt-32 sm:pb-28 sm:pt-40 lg:min-h-[min(100svh,900px)]"
    >
      <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />

      <Container className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas-2/70 px-3 py-1 text-xs text-muted">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-400" />
              {t.hero.availability}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.22em] text-accent-soft sm:text-sm">
              {t.hero.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="mt-4 text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-balance text-fg sm:text-6xl lg:text-7xl"
            >
              {profile.name}
            </h1>
            <p className="mt-4 text-2xl font-medium tracking-tight text-muted sm:text-3xl">{profile.role[language]}</p>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{t.hero.lead}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="#experiencia" className="group">
                {t.hero.ctaWork}
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </ButtonLink>
              <ButtonLink href="#contato" variant="secondary">
                <Mail size={16} aria-hidden="true" />
                {t.hero.ctaContact}
              </ButtonLink>
              <ButtonLink href={profile.links.github} variant="ghost" external>
                <GithubIcon size={16} />
                GitHub
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-10 flex items-center gap-2 text-sm text-muted">
              <MapPin size={15} aria-hidden="true" className="text-accent-soft" />
              {profile.location[language]}
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="hidden md:block">
          <HeroVisual />
        </Reveal>
      </Container>
    </section>
  )
}
