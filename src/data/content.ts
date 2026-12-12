/**
 * Textes français et structure commune à toutes les langues (anglais : content.en.ts).
 * Typographie française : espace insécable (U+00A0) avant « : » et « ? ».
 */

export type SectionId = 'approche' | 'travaux' | 'expertise' | 'parcours'

export interface NavItem {
  id: SectionId
  label: string
}

export interface ExternalLink {
  label: string
  href: string
}

export interface Step {
  title: string
  text: string
}

export interface Project {
  meta: string
  title: string
  text: string
  tags: string[]
}

export interface FeaturedProject extends Project {
  /** Remplace le marqueur `{keyFact}` dans `text`, mis en valeur à l'affichage. */
  keyFact: string
  architecture: {
    label: string
    /** Résumé lu par les technologies d'assistance à la place du schéma. */
    summary: string
    layers: string[]
    ai: { title: string; text: string }
  }
}

export interface Career {
  period: string
  company: string
  role: string
}

/** Ancres des sections, identiques dans toutes les langues. */
export const SECTION_IDS: readonly SectionId[] = ['approche', 'travaux', 'expertise', 'parcours']

export const KEY_FACT_MARKER = '{keyFact}'

export const content = {
  owner: 'Kévin Joya',

  profiles: {
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/k%C3%A9vin-joya-5b6250133/',
    },
    github: { label: 'GitHub', href: 'https://github.com/Kvin3324' },
  } satisfies Record<string, ExternalLink>,

  /** Balises de la page et aperçu de partage (voir Head.tsx). */
  meta: {
    title: 'Kévin Joya — Product Engineer IA',
    description:
      'Kévin Joya, Product Engineer IA\u00A0: IA générative, agents, RAG et context engineering, avec un socle front en Vue, React et Next.js.',
    shareDescription:
      'Je transforme des besoins produit en plateformes IA fiables, déployées en production.',
    imageAlt:
      'Kévin Joya, Product Engineer IA\u00A0: trois cercles Produit, IA et Front qui se recoupent.',
    jobTitle: 'Product Engineer IA',
    knowsAbout: [
      'IA générative',
      'Agentic AI',
      'RAG',
      'Context engineering',
      'React',
      'Vue',
      'Next.js',
    ],
  },

  nav: [
    { id: 'approche', label: 'Approche' },
    { id: 'travaux', label: 'Travaux' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'parcours', label: 'Parcours' },
  ] satisfies NavItem[],

  ui: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    mobileNav: 'Navigation mobile',
    menu: 'Menu',
    close: 'Fermer',
    contact: 'Me contacter',
    newTab: ' (nouvel onglet)',
    backToTop: 'Haut de page',
  },

  hero: {
    title: 'Je transforme des besoins produit en plateformes IA fiables, déployées en production.',
    lead: 'Product Engineer IA\u00A0: IA générative, agents, RAG et context engineering, avec un socle front solide en Vue, React et Next.js. Je cadre, je conçois, je livre.',
    primary: 'Voir mes travaux',
    venn: { product: 'Produit', ai: 'IA', front: 'Front' },
  },

  keywords: {
    label: 'Domaines',
    items: [
      'IA générative',
      'Agentic AI',
      'Context engineering',
      'RAG',
      'Agent skills',
      'Agentic coding',
    ],
  },

  approach: {
    title: 'Product Engineer, concrètement\u00A0: du besoin à la prod.',
    steps: [
      {
        title: 'Cadrer',
        text: 'Je pars du besoin, pas de la techno\u00A0: backlog Jira, documentation Confluence, arbitrages.',
      },
      {
        title: 'Concevoir l’IA',
        text: 'Context engineering, architecture RAG, prompt engineering, agents et skills réutilisables avec Claude Code, OpenCode et Kilo Code.',
      },
      {
        title: 'Livrer',
        text: 'API FastAPI et PostgreSQL, front Next.js et TypeScript, Docker, Terraform, CI/CD GitLab.',
      },
      {
        title: 'Sécuriser',
        text: 'DevSecOps intégré à la CI\u00A0: Trivy, Gitleaks et Semgrep à chaque livraison.',
      },
    ] satisfies Step[],
  },

  work: {
    title: 'Ce que j’ai construit.',
    featured: {
      meta: 'CELAD · 2026 – aujourd’hui',
      title: 'Celad Academy',
      text: `Plateforme LMS agentique interne, enrichie d’IA générative et utilisée par ${KEY_FACT_MARKER}. Je porte le produit de bout en bout\u00A0: besoins, backlog, architecture, déploiement.`,
      keyFact: 'plus de 700 utilisateurs',
      tags: [
        'LLM',
        'RAG',
        'Agentic AI',
        'Context engineering',
        'Claude',
        'FastAPI',
        'Next.js',
        'Terraform',
        'GitLab CI',
      ],
      architecture: {
        label: 'Architecture simplifiée',
        summary:
          'Architecture simplifiée\u00A0: front Next.js, React et TypeScript, puis API FastAPI et PostgreSQL, puis couche IA\u00A0: chunking, embeddings, recherche sémantique et Claude.',
        layers: ['Front · Next.js, React, TypeScript', 'API · FastAPI, PostgreSQL'],
        ai: {
          title: 'Couche IA',
          text: 'Chunking → embeddings → recherche sémantique → Claude',
        },
      },
    } satisfies FeaturedProject,
    others: [
      {
        meta: 'Ticket · 2024 – 2025',
        title: 'Ticket',
        text: 'J’ai créé une application de gestion budgétaire et porté le produit du front au marketing\u00A0: Vue 3 et TypeScript, page de présentation en React, Google Ads, prospection de partenaires. MVP en production.',
        tags: ['Vue 3', 'Pinia', 'AWS', 'Appwrite'],
      },
      {
        meta: 'Ateme · 2025 – 2026',
        title: 'Migration vers la Composition API',
        text: 'Je pilote la réécriture de l’Options API vers Vue 3 et j’intègre les nouvelles vues depuis les maquettes, dans le respect du design system.',
        tags: ['Vue 3', 'Storybook', 'Jest', 'GraphQL'],
      },
    ] satisfies Project[],
  },

  expertise: {
    title: 'Trois terrains, une même logique produit.',
    ai: 'IA générative',
    specialtiesLabel: 'Spécialités',
    specialties: [
      'Agentic AI',
      'Context engineering',
      'RAG',
      'Agent skills',
      'Garde-fous anti-hallucination',
      'Évaluation (evals)',
    ],
    toolsLabel: 'Outils & expertise',
    tools: [
      'LLM',
      'Prompt engineering',
      'Embeddings',
      'Sorties structurées JSON',
      'Few-shot',
      'Recherche sémantique',
      'Agentic coding',
      'Claude Code',
      'OpenCode',
      'Kilo Code',
      'GitHub Copilot',
    ],
    stacks: [
      {
        title: 'Front et qualité',
        items: [
          'Vue 2 et 3, Nuxt 2 et 3',
          'React, Next.js, TypeScript',
          'Pinia, Vuex, Redux',
          'Vitest, Jest, Testing Library',
          'Tailwind, SCSS, Figma',
        ],
      },
      {
        title: 'Back et DevOps',
        items: [
          'Python, FastAPI, PostgreSQL',
          'Docker, Terraform, Ansible',
          'GitLab CI/CD, DevSecOps',
          'Scaleway, AWS, Appwrite',
        ],
      },
    ],
  },

  career: {
    title: 'Sept ans à livrer du produit.',
    items: [
      { period: '2026 – auj.', company: 'CELAD', role: 'Product Engineer' },
      { period: '2025 – 2026', company: 'Ateme', role: 'Développeur front-end' },
      { period: '2024 – 2025', company: 'Ticket', role: 'Projet entrepreneurial perso' },
      { period: '2022 – 2024', company: 'Ecoco2 / Udwi', role: 'Développeur front-end' },
      { period: '2021 – 2022', company: 'Bluecoders', role: 'Développeur front-end' },
      { period: '2019', company: 'Purchease', role: 'Développeur full-stack' },
    ] satisfies Career[],
  },

  contact: {
    title: 'Un produit IA à cadrer, construire ou livrer\u00A0?',
    linkedin: 'Échanger sur LinkedIn',
    github: 'Voir mon GitHub',
    copyright: '© 2026 Kévin Joya',
  },
}

/** Structure que chaque langue doit remplir en entier. */
export type Content = typeof content
