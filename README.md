# Portfólio | Igor Abreu Nascimento

Portfólio profissional de Igor Abreu Nascimento, Analista de Dados. Site de página única, bilíngue (PT-BR e EN), com visual escuro e pré-renderização no build para SEO.

**Stack:** React 19, TypeScript, Vite, Tailwind CSS 4 e Lucide React. As animações usam CSS e `IntersectionObserver`, sem biblioteca extra.

## Requisitos

- Node.js 20 ou superior
- npm

## Rodando localmente

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

## Scripts

| Comando             | O que faz                                                          |
| ------------------- | ------------------------------------------------------------------ |
| `npm run dev`       | Servidor de desenvolvimento com recarga automática                 |
| `npm run build`     | Checagem de tipos, build de produção e pré-renderização do HTML    |
| `npm run preview`   | Serve a pasta `dist` localmente (`http://localhost:4173`)          |
| `npm run typecheck` | Apenas a checagem de tipos do TypeScript                           |
| `npm run projects`  | Atualiza a lista de projetos a partir do GitHub                    |

## Estrutura

```
src/
  components/      Seções da página (Header, Hero, About, Experience, Skills,
                   Education, Projects, Contact, Footer) e componentes de UI
  data/            Todo o conteúdo do site, separado da apresentação
    profile.ts       Nome, cargo, e-mail e links
    experience.ts    Experiências profissionais
    skills.ts        Ferramentas por categoria
    education.ts     Formação acadêmica
    projects.ts      Projetos: repositórios do GitHub + complementos manuais
    github-projects.json  Gerado pelo script de busca no GitHub
    github.config.json    Usuário, tópico e lista de repositórios exibidos
    highlights.ts    Destaques da seção "Sobre mim"
    translations.ts  Textos de interface em PT-BR e EN
  hooks/           useLanguage, useActiveSection, useInView, useScrolled
  i18n/            Contexto e provider de idioma
  utils/date.ts    Datas e cálculo do tempo de experiência
  styles/index.css Tokens de cor, fontes e animações
  entry-server.tsx Renderização usada na pré-renderização do build
scripts/
  prerender.mjs    Injeta o HTML no index.html e gera robots.txt e sitemap.xml
  fetch-github-projects.mjs  Busca os repositórios com o tópico "portfolio"
public/            Favicon, imagem Open Graph e llms.txt
```

## Editando o conteúdo

Todo o texto fica em `src/data`. Cada texto traduzível tem o formato `{ pt: '...', en: '...' }`, e o TypeScript acusa erro se uma tradução estiver faltando.

- **Tempo de experiência:** calculado automaticamente a partir da data de início em `experience.ts`.
- **Projetos (automático pelo GitHub):** veja a seção abaixo.
- **Idioma:** o site abre em português. A escolha do visitante fica salva no navegador.

## Projetos vindos do GitHub

A seção "Projetos" mostra os repositórios públicos de `igorigu` escolhidos de uma destas formas (os outros não aparecem):

- **Lista fixa** em `src/data/github.config.json`, no campo `repos`. A ordem da lista é a ordem no site. Hoje: `customer_behavior`, `short-url` e `download-link`.
- **Tópico `portfolio`** no GitHub. Esses aparecem depois dos da lista, do mais recente ao mais antigo.

**Para publicar um projeto no site:**

1. Adicione o nome do repositório em `repos` no `github.config.json` (ou o tópico `portfolio` no GitHub, na engrenagem ao lado de **About**).
2. No GitHub, em **Topics**, coloque as tecnologias usadas (ex.: `python`, `pandas`, `power-bi`). Elas viram as etiquetas do card, com as ferramentas de dados primeiro.
3. Se houver uma versão publicada (dashboard, app), coloque o link em **Website**. Ele vira o botão "Ver demonstração".
4. Faça um novo deploy (ou rode `npm run dev` localmente). A lista é buscada no build.

**O que o card mostra:** nome do repositório formatado como título, descrição do GitHub, tópicos como tecnologias, link para o código e link de demonstração. Forks e repositórios arquivados são ignorados. Tópicos que descrevem o tema e não uma tecnologia (ex.: `url-shortener`) podem ser escondidos em `hiddenTopics`, em `src/data/projects.ts`.

**Textos em dois idiomas:** a descrição do GitHub existe em um idioma só. A versão em inglês fica em `githubOverrides`, em `src/data/projects.ts`, com o nome do repositório como chave. Ali também dá para definir problema, solução e imagem (há um exemplo comentado). Se você mudar a descrição no GitHub, atualize a tradução também. Projetos que não estão no GitHub podem ir em `manualProjects`, no mesmo arquivo.

**Como funciona:** `scripts/fetch-github-projects.mjs` consulta a API pública do GitHub antes do `dev` e do `build` e salva o resultado em `src/data/github-projects.json`. Se a API falhar, o arquivo anterior é mantido e o build segue normalmente. Variáveis opcionais: `GITHUB_USERNAME`, `PORTFOLIO_TOPIC` e `GITHUB_TOKEN` (só se o limite de 60 requisições por hora da API sem autenticação for atingido). Para atualizar a lista sem rodar o build inteiro: `npm run projects`.

Se a lista estiver vazia e nenhum repositório tiver o tópico, a seção mostra a mensagem "Novos projetos em desenvolvimento".

## Publicando na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Na Vercel, clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta Vite automaticamente. As configurações já estão em `vercel.json`:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Clique em **Deploy**.

A URL usada nas tags canônicas, no Open Graph, no `robots.txt` e no `sitemap.xml` é definida no build, nesta ordem:

1. Variável de ambiente `SITE_URL` (use quando tiver domínio próprio, por exemplo `https://igorabreu.com.br`)
2. `VERCEL_PROJECT_PRODUCTION_URL`, preenchida automaticamente pela Vercel
3. `http://localhost:4173` em builds locais

Para configurar um domínio próprio, adicione-o em **Settings → Domains** e crie a variável `SITE_URL` em **Settings → Environment Variables**. Depois, faça um novo deploy.

### Pela linha de comando (opcional)

```bash
npm i -g vercel
vercel        # primeiro deploy (preview)
vercel --prod # produção
```

## SEO e acessibilidade

- HTML pré-renderizado: o conteúdo aparece no código-fonte sem depender de JavaScript
- Título, meta description, Open Graph, Twitter Card e dados estruturados (`ProfilePage` / `Person`)
- `robots.txt`, `sitemap.xml` e `llms.txt`
- Um único `h1`, `h2` por seção, link "Pular para o conteúdo" e foco visível
- Menu e seletor de idioma acessíveis por teclado e leitores de tela
- Animações desativadas com `prefers-reduced-motion`

## Ícones

Ícones de interface do [Lucide](https://lucide.dev). As ferramentas (Excel, SQL, Power BI etc.) usam representações visuais do Lucide em vez de logotipos oficiais, para manter o estilo consistente. Os ícones de GitHub e LinkedIn são SVGs próprios em `src/components/ui/BrandIcons.tsx`.
