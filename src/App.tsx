import { useEffect } from 'react'
import { About } from './components/About/About'
import { Contact } from './components/Contact/Contact'
import { Education } from './components/Education/Education'
import { Experience } from './components/Experience/Experience'
import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { Projects } from './components/Projects/Projects'
import { Skills } from './components/Skills/Skills'
import { useLanguage } from './hooks/useLanguage'
import { LanguageProvider } from './i18n/LanguageProvider'

function Page() {
  const { t, isSwitching } = useLanguage()

  // Links diretos como /#projetos: a montagem do React substitui o HTML pré-renderizado
  // e o navegador perde a posição, então a rolagem até a seção é refeita aqui.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [])

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-lg bg-accent-strong px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.header.skipToContent}
      </a>
      <Header />
      <div className={`transition-opacity duration-200 ease-out ${isSwitching ? 'opacity-0' : 'opacity-100'}`}>
        <main id="conteudo" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Education />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  )
}
