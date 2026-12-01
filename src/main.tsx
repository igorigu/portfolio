import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './styles/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'

const container = document.getElementById('root')
if (!container) throw new Error('Elemento #root não encontrado.')

// O HTML pré-renderizado no build (para SEO) é substituído pela aplicação interativa.
createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
window.__APP_MOUNTED__ = true
