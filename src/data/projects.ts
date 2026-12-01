import type { Localized } from '../types'
import githubRepos from './github-projects.json'

export interface ProjectImage {
  /** URL completa ou caminho a partir da pasta /public, por exemplo: /projects/meu-projeto.webp */
  src: string
  alt: Localized
}

export interface Project {
  id: string
  /** Texto curto acima do título, por exemplo "igorigu/nome-do-repositorio". */
  label?: string
  title: Localized
  description: Localized
  /** Problema abordado pelo projeto. */
  problem?: Localized
  /** Solução desenvolvida. */
  solution?: Localized
  technologies: string[]
  images?: ProjectImage[]
  githubUrl?: string
  demoUrl?: string
}

/** Formato salvo por scripts/fetch-github-projects.mjs. */
interface GithubRepo {
  name: string
  description: string
  url: string
  homepage: string | null
  language: string | null
  topics: string[]
  pushedAt: string
}

/** Complemento de um repositório. Título e descrição podem trazer só um dos idiomas. */
type GithubOverride = Partial<Omit<Project, 'id' | 'title' | 'description'>> & {
  title?: Partial<Localized>
  description?: Partial<Localized>
}

/**
 * Complementos opcionais para repositórios do GitHub, pela chave do nome do repositório.
 * A descrição do GitHub existe em um idioma só (aqui, português); o campo "en" traz a versão
 * em inglês. Também dá para definir problema, solução, imagem ou trocar as tecnologias.
 * Exemplo completo:
 *
 * 'nome-do-repo': {
 *   title: { pt: 'Título em português', en: 'English title' },
 *   description: { en: 'Summary in English.' },
 *   problem: { pt: '...', en: '...' },
 *   solution: { pt: '...', en: '...' },
 *   images: [{ src: '/projects/nome-do-repo.webp', alt: { pt: '...', en: '...' } }],
 * },
 */
const githubOverrides: Record<string, GithubOverride> = {
  customer_behavior: {
    title: { pt: 'Comportamento de Clientes', en: 'Customer Behavior' },
    description: {
      en: 'Purchase behavior analysis of retail customers: data cleaning in Python (pandas), business analysis in SQL (PostgreSQL) and an interactive dashboard in Power BI.',
    },
  },
  'short-url': {
    description: {
      en: 'URL shortener with link expiration, click statistics (pandas) and an Excel report. Python/FastAPI API and Angular front end, deployed on Vercel with PostgreSQL (Neon).',
    },
  },
  'download-link': {
    description: {
      en: 'Download YouTube music as MP3, one track at a time or in batches, with history and reports. FastAPI + Angular.',
    },
  },
}

/**
 * Tópicos que descrevem o tema ou a atividade do projeto, não uma tecnologia. Não viram etiqueta
 * no card (também evita termos em inglês como "Data Cleaning" na versão em português).
 */
const hiddenTopics = new Set([
  'short-url',
  'url-shortener',
  'youtube-downloader',
  'youtube-to-mp3',
  'mp3',
  'customer-behavior',
  'business-intelligence',
  'dashboard',
  'data-analysis',
  'data-cleaning',
  'data-visualization',
  'exploratory-data-analysis',
])

/**
 * Tecnologias de dados aparecem primeiro nas etiquetas, nesta ordem. As demais vêm depois,
 * na ordem do GitHub.
 */
const dataFirst = [
  'python',
  'pandas',
  'numpy',
  'sql',
  'postgresql',
  'mysql',
  'sqlite',
  'power-bi',
  'powerbi',
  'looker-studio',
  'excel',
  'sqlalchemy',
  'psycopg2',
  'openpyxl',
]

/**
 * Projetos que não estão no GitHub (ou que você prefere cadastrar à mão).
 * Seguem o mesmo formato de Project e aparecem depois dos projetos do GitHub.
 */
const manualProjects: Project[] = []

/** Nomes de tópicos do GitHub com a grafia correta. Os demais viram "Title Case". */
const topicLabels: Record<string, string> = {
  python: 'Python',
  pandas: 'Pandas',
  numpy: 'NumPy',
  sql: 'SQL',
  mysql: 'MySQL',
  postgresql: 'PostgreSQL',
  sqlite: 'SQLite',
  excel: 'Excel',
  'power-bi': 'Power BI',
  powerbi: 'Power BI',
  'looker-studio': 'Looker Studio',
  ga4: 'GA4',
  'google-analytics': 'Google Analytics',
  'google-analytics-4': 'Google Analytics 4',
  gtm: 'GTM',
  'google-tag-manager': 'Google Tag Manager',
  jupyter: 'Jupyter',
  'jupyter-notebook': 'Jupyter Notebook',
  matplotlib: 'Matplotlib',
  seaborn: 'Seaborn',
  plotly: 'Plotly',
  'scikit-learn': 'scikit-learn',
  etl: 'ETL',
  eda: 'EDA',
  'data-analysis': 'Data Analysis',
  'data-visualization': 'Data Visualization',
  dashboard: 'Dashboard',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  html: 'HTML',
  css: 'CSS',
  scss: 'SCSS',
  api: 'API',
  'rest-api': 'REST API',
  fastapi: 'FastAPI',
  angular: 'Angular',
  docker: 'Docker',
  sqlalchemy: 'SQLAlchemy',
  openpyxl: 'openpyxl',
  psycopg2: 'psycopg2',
  pytest: 'pytest',
  neon: 'Neon',
  vercel: 'Vercel',
  ffmpeg: 'FFmpeg',
  'yt-dlp': 'yt-dlp',
}

/** Palavras com grafia própria nos títulos gerados a partir do nome do repositório. */
const titleWords: Record<string, string> = { url: 'URL', api: 'API', sql: 'SQL', bi: 'BI', ga4: 'GA4' }

function formatTopic(topic: string) {
  return (
    topicLabels[topic] ??
    topic
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  )
}

/** "customer-behavior" → "Customer Behavior" */
function formatRepoName(name: string) {
  return name
    .split(/[-_]/)
    .filter(Boolean)
    .map((word) => titleWords[word.toLowerCase()] ?? word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function getTechnologies(repo: GithubRepo) {
  const topics = repo.topics.filter((topic) => !hiddenTopics.has(topic))
  if (topics.length === 0) return repo.language ? [repo.language] : []
  const priority = (topic: string) => {
    const index = dataFirst.indexOf(topic)
    return index === -1 ? dataFirst.length : index
  }
  // sort é estável: tópicos fora da lista mantêm a ordem original.
  return [...topics].sort((a, b) => priority(a) - priority(b)).map(formatTopic)
}

function fromGithub(repo: GithubRepo): Project {
  const title = formatRepoName(repo.name)
  const technologies = getTechnologies(repo)

  const project: Project = {
    id: repo.name,
    title: { pt: title, en: title },
    description: { pt: repo.description, en: repo.description },
    technologies,
    // Sem imagem automática: a prévia do GitHub inclui a foto de perfil. Use githubOverrides para adicionar uma.
    label: new URL(repo.url).pathname.slice(1),
    githubUrl: repo.url,
    demoUrl: repo.homepage ?? undefined,
  }

  const { title: titleOverride, description: descriptionOverride, ...rest } = githubOverrides[repo.name] ?? {}
  return {
    ...project,
    ...rest,
    title: { ...project.title, ...titleOverride },
    description: { ...project.description, ...descriptionOverride },
  }
}

/**
 * Lista final exibida na seção "Projetos": repositórios do GitHub definidos em
 * github.config.json (lista "repos" ou tópico "portfolio"), seguidos dos projetos manuais.
 * Se estiver vazia, a seção mostra a mensagem de "novos projetos em desenvolvimento".
 */
export const projects: Project[] = [...(githubRepos as GithubRepo[]).map(fromGithub), ...manualProjects]
