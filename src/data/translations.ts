import type { Language, SectionId } from '../types'

/**
 * Textos de interface e conteúdo editorial em PT-BR.
 * O dicionário em inglês segue exatamente a mesma estrutura (garantido pelo tipo Dictionary).
 */
const pt = {
  meta: {
    title: 'Igor Abreu Nascimento | Analista de Dados',
    description:
      'Portfólio profissional de Igor Abreu Nascimento, Analista de Dados formado em Ciência da Computação, com experiência em análise de dados, marketing analytics, SQL, Python, Power BI e ferramentas de analytics.',
  },
  common: {
    newTab: '(abre em nova aba)',
  },
  header: {
    skipToContent: 'Pular para o conteúdo',
    homeLink: 'Igor Abreu, voltar ao início',
    mainNav: 'Navegação principal',
    mobileNav: 'Navegação móvel',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    languageGroup: 'Selecionar idioma',
  },
  nav: {
    inicio: 'Início',
    sobre: 'Sobre',
    experiencia: 'Experiência',
    habilidades: 'Habilidades',
    formacao: 'Formação',
    projetos: 'Projetos',
    contato: 'Contato',
  } satisfies Record<SectionId, string>,
  hero: {
    eyebrow: 'Olá, eu sou',
    lead: 'Transformando dados em informações relevantes para apoiar decisões e gerar oportunidades.',
    ctaWork: 'Conheça meu trabalho',
    ctaContact: 'Entre em contato',
    availability: 'Aberto a novas oportunidades',
  },
  about: {
    title: 'Sobre mim',
    paragraphs: [
      'Sou formado em Ciência da Computação pela Universidade Paulista (UNIP) e trabalho como Analista de Dados na Rm Digital desde agosto de 2025.',
      'No dia a dia, extraio e trato dados, monto dashboards e relatórios e analiso campanhas de marketing. Também configuro tags no Google Tag Manager e acompanho os dados no Google Analytics 4.',
      'Minhas principais ferramentas são Excel, SQL, Power BI e Python. A parte que mais me interessa vem depois da análise: transformar números em informação que alguém consiga usar para decidir o próximo passo.',
    ],
    objectiveLabel: 'Objetivo profissional',
    objective:
      'Atuar como Analista de Dados, aplicando conhecimentos técnicos e analíticos para transformar dados em informações relevantes, apoiar decisões estratégicas e contribuir para a solução de problemas de negócio.',
    highlightsLabel: 'Destaques',
  },
  experience: {
    title: 'Experiência profissional',
    present: 'Atualmente',
    current: 'Atual',
    activitiesLabel: 'Principais atividades',
    periodLabel: 'Período',
    durationLabel: 'Tempo de experiência',
  },
  skills: {
    title: 'Conhecimentos técnicos',
    intro: 'Ferramentas que uso no trabalho com dados, organizadas pela etapa em que cada uma entra.',
  },
  education: {
    title: 'Formação acadêmica',
    completion: 'Conclusão',
  },
  projects: {
    title: 'Projetos',
    emptyTitle: 'Novos projetos em desenvolvimento.',
    emptyText: 'Em breve, compartilharei aplicações práticas envolvendo análise, tratamento e visualização de dados.',
    emptyCta: 'Acompanhe no GitHub',
    problem: 'Problema',
    solution: 'Solução',
    technologies: 'Tecnologias',
    code: 'Código no GitHub',
    demo: 'Ver demonstração',
  },
  contact: {
    title: 'Vamos conversar?',
    text: 'Estou aberto a novas oportunidades profissionais e conexões na área de tecnologia e análise de dados.',
    emailLabel: 'E-mail',
    emailAction: 'Enviar e-mail',
    linkedinAction: 'Acessar LinkedIn',
    githubAction: 'Acessar GitHub',
    copyEmail: 'Copiar e-mail',
    copied: 'E-mail copiado',
    location: 'Baseado em',
  },
  footer: {
    credits: 'Desenvolvido com dedicação por Igor Abreu Nascimento.',
    rights: 'Todos os direitos reservados.',
    backToTop: 'Voltar ao topo',
  },
}

export type Dictionary = typeof pt

const en: Dictionary = {
  meta: {
    title: 'Igor Abreu Nascimento | Data Analyst',
    description:
      'Professional portfolio of Igor Abreu Nascimento, a Data Analyst with a Computer Science degree and experience in data analysis, marketing analytics, SQL, Python, Power BI and analytics tools.',
  },
  common: {
    newTab: '(opens in a new tab)',
  },
  header: {
    skipToContent: 'Skip to content',
    homeLink: 'Igor Abreu, back to top',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageGroup: 'Select language',
  },
  nav: {
    inicio: 'Home',
    sobre: 'About',
    experiencia: 'Experience',
    habilidades: 'Skills',
    formacao: 'Education',
    projetos: 'Projects',
    contato: 'Contact',
  },
  hero: {
    eyebrow: "Hi, I'm",
    lead: 'Turning data into relevant information to support decisions and uncover opportunities.',
    ctaWork: 'See my work',
    ctaContact: 'Get in touch',
    availability: 'Open to new opportunities',
  },
  about: {
    title: 'About me',
    paragraphs: [
      'I hold a degree in Computer Science from Universidade Paulista (UNIP) and have been working as a Data Analyst at Rm Digital since August 2025.',
      'My day-to-day involves extracting and cleaning data, building dashboards and reports, and analyzing marketing campaigns. I also set up tags in Google Tag Manager and follow the data in Google Analytics 4.',
      'My main tools are Excel, SQL, Power BI and Python. The part I care about most comes after the analysis: turning numbers into information someone can use to decide what to do next.',
    ],
    objectiveLabel: 'Career objective',
    objective:
      'To work as a Data Analyst, applying technical and analytical skills to turn data into relevant information, support strategic decisions and help solve business problems.',
    highlightsLabel: 'Highlights',
  },
  experience: {
    title: 'Professional experience',
    present: 'Present',
    current: 'Current',
    activitiesLabel: 'Key responsibilities',
    periodLabel: 'Period',
    durationLabel: 'Time in role',
  },
  skills: {
    title: 'Technical skills',
    intro: 'Tools I use in my data work, grouped by the stage of the process where each one fits.',
  },
  education: {
    title: 'Education',
    completion: 'Graduation',
  },
  projects: {
    title: 'Projects',
    emptyTitle: 'New projects in progress.',
    emptyText: "Soon I'll be sharing hands-on work covering data analysis, cleaning and visualization.",
    emptyCta: 'Follow on GitHub',
    problem: 'Problem',
    solution: 'Solution',
    technologies: 'Technologies',
    code: 'Code on GitHub',
    demo: 'Live demo',
  },
  contact: {
    title: "Let's talk",
    text: "I'm open to new career opportunities and connections in technology and data analysis.",
    emailLabel: 'Email',
    emailAction: 'Send an email',
    linkedinAction: 'View LinkedIn',
    githubAction: 'View GitHub',
    copyEmail: 'Copy email',
    copied: 'Email copied',
    location: 'Based in',
  },
  footer: {
    credits: 'Built with care by Igor Abreu Nascimento.',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}

export const translations: Record<Language, Dictionary> = { pt, en }
