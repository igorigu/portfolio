/**
 * Busca no GitHub os repositórios que vão para a seção "Projetos" e salva em
 * src/data/github-projects.json.
 *
 * Roda antes do `dev` e do `build`. Um repositório aparece no site quando:
 *   - está na lista "repos" de src/data/github.config.json, ou
 *   - tem o tópico "portfolio" no GitHub (About > engrenagem > Topics).
 *
 * Variáveis de ambiente opcionais:
 *   GITHUB_USERNAME  usuário do GitHub (padrão: o do github.config.json)
 *   PORTFOLIO_TOPIC  tópico que marca os projetos do site (padrão: portfolio)
 *   GITHUB_TOKEN     token de leitura, só necessário se o limite da API sem autenticação for atingido
 *
 * Se a API falhar, o arquivo existente é mantido e o build continua normalmente.
 */
import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outputPath = resolve(root, 'src/data/github-projects.json')
const config = JSON.parse(await readFile(resolve(root, 'src/data/github.config.json'), 'utf8'))

const username = process.env.GITHUB_USERNAME?.trim() || config.username
const topic = (process.env.PORTFOLIO_TOPIC?.trim() || config.topic || 'portfolio').toLowerCase()
/** Repositórios exibidos mesmo sem o tópico, na ordem da lista. */
const pinned = (config.repos ?? []).map((name) => name.toLowerCase())
const token = process.env.GITHUB_TOKEN?.trim()

async function fetchAllRepos() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-build',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
  const repos = []
  for (let page = 1; page <= 10; page++) {
    const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&per_page=100&page=${page}`
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(15000) })
    if (!response.ok) throw new Error(`GitHub respondeu ${response.status} ${response.statusText}`)
    const batch = await response.json()
    repos.push(...batch)
    if (batch.length < 100) break
  }
  return repos
}

try {
  const repos = await fetchAllRepos()
  const rank = (repo) => {
    const index = pinned.indexOf(repo.name.toLowerCase())
    return index === -1 ? pinned.length : index
  }
  const selected = repos
    .filter((repo) => !repo.fork && !repo.archived && !repo.private)
    .filter(
      (repo) =>
        pinned.includes(repo.name.toLowerCase()) || (repo.topics ?? []).map((t) => t.toLowerCase()).includes(topic),
    )
    // Primeiro os da lista (na ordem definida), depois os marcados pelo tópico, do mais recente ao mais antigo.
    .sort((a, b) => rank(a) - rank(b) || Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
    .map((repo) => ({
      name: repo.name,
      description: repo.description ?? '',
      url: repo.html_url,
      homepage: repo.homepage || null,
      language: repo.language ?? null,
      topics: (repo.topics ?? []).filter((t) => t.toLowerCase() !== topic),
      pushedAt: repo.pushed_at,
    }))

  const missing = pinned.filter((name) => !selected.some((repo) => repo.name.toLowerCase() === name))
  if (missing.length > 0)
    console.warn(`⚠ Não encontrados (nome errado, privado, fork ou arquivado): ${missing.join(', ')}`)

  await writeFile(outputPath, `${JSON.stringify(selected, null, 2)}\n`)
  console.log(`✓ GitHub: ${selected.length} projeto(s) de ${repos.length} repositório(s) de ${username}`)
} catch (error) {
  if (!existsSync(outputPath)) await writeFile(outputPath, '[]\n')
  console.warn(`⚠ Não foi possível buscar os projetos no GitHub (${error.message}). Mantendo a lista atual.`)
}
