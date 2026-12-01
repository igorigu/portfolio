import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../../data/profile'
import { sectionIds } from '../../data/sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useLanguage } from '../../hooks/useLanguage'
import { useScrolled } from '../../hooks/useScrolled'
import { Container } from '../ui/Container'
import { Monogram } from '../ui/Logo'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Header() {
  const { t, isSwitching } = useLanguage()
  const active = useActiveSection(sectionIds)
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)

  // Fecha o menu móvel com Esc ou quando a tela passa para o layout desktop.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onChange = () => desktop.matches && setMenuOpen(false)
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onChange)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onChange)
    }
  }, [menuOpen])

  const solid = scrolled
  const fade = `transition-opacity duration-200 ${isSwitching ? 'opacity-0' : 'opacity-100'}`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        menuOpen
          ? 'border-line/70 bg-canvas/95 backdrop-blur-md'
          : solid
            ? 'border-line/70 bg-canvas/80 backdrop-blur-md'
            : 'border-transparent bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#inicio"
          aria-label={t.header.homeLink}
          className="group flex items-center gap-2.5 rounded-md"
          onClick={() => setMenuOpen(false)}
        >
          <Monogram className="transition-colors duration-200 group-hover:border-accent/60" />
          <span className="text-sm font-semibold tracking-tight text-fg">{profile.shortName}</span>
        </a>

        <nav aria-label={t.header.mainNav} className="hidden lg:block">
          <ul className={`flex items-center gap-0.5 ${fade}`}>
            {sectionIds.map((id) => {
              const isActive = active === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-md px-3 py-2 text-sm transition-colors duration-200 ${
                      isActive ? 'text-fg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {t.nav[id]}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg border border-line bg-canvas-2/80 text-fg transition-colors hover:border-accent/60 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <nav aria-label={t.header.mobileNav} className="border-t border-line/70">
            <Container>
              <ul className={`flex flex-col py-3 ${fade}`}>
                {sectionIds.map((id) => {
                  const isActive = active === id
                  return (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3 py-3 text-base transition-colors ${
                          isActive ? 'bg-surface/70 text-fg' : 'text-muted hover:bg-surface/40 hover:text-fg'
                        }`}
                      >
                        {t.nav[id]}
                        {isActive && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </Container>
          </nav>
        </div>
      </div>
    </header>
  )
}
