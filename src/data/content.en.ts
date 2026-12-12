import { content, KEY_FACT_MARKER, type Content } from './content'

/** Textes anglais. Ce qui ne se traduit pas (noms, outils, liens) est repris du français. */
export const contentEn: Content = {
  owner: content.owner,
  profiles: content.profiles,

  meta: {
    title: 'Kévin Joya — AI Product Engineer',
    description:
      'Kévin Joya, AI Product Engineer: generative AI, agents, RAG and context engineering, backed by front-end expertise in Vue, React and Next.js.',
    shareDescription: 'I turn product needs into reliable AI platforms, shipped to production.',
    imageAlt:
      'Kévin Joya, AI Product Engineer: three overlapping circles labeled Product, AI and Front end.',
    jobTitle: 'AI Product Engineer',
    knowsAbout: [
      'Generative AI',
      'Agentic AI',
      'RAG',
      'Context engineering',
      'React',
      'Vue',
      'Next.js',
    ],
  },

  nav: [
    { id: 'approche', label: 'Approach' },
    { id: 'travaux', label: 'Work' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'parcours', label: 'Career' },
  ],

  ui: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    menu: 'Menu',
    close: 'Close',
    contact: 'Contact me',
    newTab: ' (new tab)',
    backToTop: 'Back to top',
  },

  hero: {
    title: 'I turn product needs into reliable AI platforms, shipped to production.',
    lead: 'AI Product Engineer: generative AI, agents, RAG and context engineering, backed by solid front-end skills in Vue, React and Next.js. I scope, I design, I ship.',
    primary: 'See my work',
    venn: { product: 'Product', ai: 'AI', front: 'Front end' },
  },

  keywords: {
    label: 'Focus areas',
    items: [
      'Generative AI',
      'Agentic AI',
      'Context engineering',
      'RAG',
      'Agent skills',
      'Agentic coding',
    ],
  },

  approach: {
    title: 'Product engineering in practice: from need to production.',
    steps: [
      {
        title: 'Scope',
        text: 'I start with the need, not the tech: Jira backlog, Confluence documentation, trade-offs.',
      },
      {
        title: 'Design the AI',
        text: 'Context engineering, RAG architecture, prompt engineering, agents and reusable skills with Claude Code, OpenCode and Kilo Code.',
      },
      {
        title: 'Ship',
        text: 'FastAPI and PostgreSQL back end, Next.js and TypeScript front end, Docker, Terraform, GitLab CI/CD.',
      },
      {
        title: 'Secure',
        text: 'DevSecOps built into CI: Trivy, Gitleaks and Semgrep on every release.',
      },
    ],
  },

  work: {
    title: 'What I’ve built.',
    featured: {
      meta: 'CELAD · 2026 – present',
      title: content.work.featured.title,
      text: `Internal agentic LMS, enhanced with generative AI and used by ${KEY_FACT_MARKER}. I own the product end to end: requirements, backlog, architecture, deployment.`,
      keyFact: 'more than 700 people',
      tags: content.work.featured.tags,
      architecture: {
        label: 'Simplified architecture',
        summary:
          'Simplified architecture: a Next.js, React and TypeScript front end, then a FastAPI and PostgreSQL API, then an AI layer: chunking, embeddings, semantic search and Claude.',
        layers: ['Front end · Next.js, React, TypeScript', 'API · FastAPI, PostgreSQL'],
        ai: {
          title: 'AI layer',
          text: 'Chunking → embeddings → semantic search → Claude',
        },
      },
    },
    others: [
      {
        meta: 'Ticket · 2024 – 2025',
        title: 'Ticket',
        text: 'I created a budgeting app and handled everything from front end to marketing: Vue 3 and TypeScript, React landing page, Google Ads, partner outreach. MVP in production.',
        tags: ['Vue 3', 'Pinia', 'AWS', 'Appwrite'],
      },
      {
        meta: 'Ateme · 2025 – 2026',
        title: 'Migration to the Composition API',
        text: 'I led the rewrite from the Options API to the Composition API in Vue 3 and built new views from mockups, in line with the design system.',
        tags: ['Vue 3', 'Storybook', 'Jest', 'GraphQL'],
      },
    ],
  },

  expertise: {
    title: 'Three fields, one product mindset.',
    ai: 'Generative AI',
    specialtiesLabel: 'Specialties',
    specialties: [
      'Agentic AI',
      'Context engineering',
      'RAG',
      'Agent skills',
      'Anti-hallucination guardrails',
      'Evaluation (evals)',
    ],
    toolsLabel: 'Tools & expertise',
    tools: [
      'LLM',
      'Prompt engineering',
      'Embeddings',
      'Structured JSON outputs',
      'Few-shot prompting',
      'Semantic search',
      'Agentic coding',
      'Claude Code',
      'OpenCode',
      'Kilo Code',
      'GitHub Copilot',
    ],
    stacks: [
      {
        title: 'Front end and quality',
        items: [
          'Vue 2 and 3, Nuxt 2 and 3',
          'React, Next.js, TypeScript',
          'Pinia, Vuex, Redux',
          'Vitest, Jest, Testing Library',
          'Tailwind, SCSS, Figma',
        ],
      },
      {
        title: 'Back end and DevOps',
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
    title: 'Seven years of shipping products.',
    items: [
      { period: '2026 – present', company: 'CELAD', role: 'Product Engineer' },
      { period: '2025 – 2026', company: 'Ateme', role: 'Front-end Developer' },
      { period: '2024 – 2025', company: 'Ticket', role: 'Personal startup project' },
      { period: '2022 – 2024', company: 'Ecoco2 / Udwi', role: 'Front-end Developer' },
      { period: '2021 – 2022', company: 'Bluecoders', role: 'Front-end Developer' },
      { period: '2019', company: 'Purchease', role: 'Full-stack Developer' },
    ],
  },

  contact: {
    title: 'Got an AI product to scope, build or ship?',
    linkedin: 'Message me on LinkedIn',
    github: 'View my GitHub',
    copyright: content.contact.copyright,
  },
}
