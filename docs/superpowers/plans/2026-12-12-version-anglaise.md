# Version anglaise Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Servir le portfolio en français sur `/` et en anglais sur `/en/`, avec un lien de switch dans l'en-tête.

**Architecture:** Chaque langue a un objet de contenu du même type `Content`. Un contexte React fournit la langue ; les composants lisent leurs textes avec `useContent()`. Le build prérend une page HTML par langue, balises `<head>` comprises.

**Tech Stack:** Vite 8, React 19, TypeScript strict, CSS Modules, Vitest, Testing Library. Node 22 (`nvm use`).

**Spec:** `docs/superpowers/specs/2026-12-12-version-anglaise-design.md`

## Global Constraints

- **Aucun commit ni push** sans demande explicite de Kévin. Chaque tâche finit par des vérifications.
- Aucune nouvelle dépendance.
- Textes, ancres et adresses du site français inchangés.
- Les tests existants passent sans modification de leurs assertions.
- Aucun débordement horizontal à partir de 320 px ; cibles de 44 px minimum.
- Commentaires de code en français, comme l'existant.
- Vérification de fin de tâche : `npm test && npm run lint && npx tsc -b`, sans erreur.

## Review Focus

1. Switch depuis la section contact : on arrive sur `#contact`, pas en haut de page (tâche 2).
2. `/en` sans barre finale ou servi par repli : la langue vient du HTML reçu, sans erreur d'hydratation (tâches 1 et 4).
3. Menu mobile ouvert : le switch est atteignable au clavier et le piège à focus tient toujours (tâche 2).
4. Texte français oublié dans la page anglaise, y compris Venn et « nouvel onglet » (tâches 1 et 3).
5. Marqueur `__SITE_URL__` ou balise française restés dans le HTML anglais (tâche 3).

## Fichiers

| Fichier | Rôle |
|---|---|
| `src/data/content.ts` | Textes français, type `Content`, `SECTION_IDS` |
| `src/data/content.en.ts` (nouveau) | Textes anglais |
| `src/i18n/locales.ts` (nouveau) | Langues, chemins, détection |
| `src/i18n/LocaleContext.ts` (nouveau) | Contexte et hooks |
| `src/components/ui/LanguageSwitch.tsx` + `.module.css` (nouveaux) | Lien de switch |
| `src/Head.tsx` (nouveau) | Balises `<head>` propres à la langue |
| `src/entry-server.tsx`, `scripts/prerender.mjs` | Génération des deux pages |

---

### Task 1: Contenu bilingue et contexte de langue

**Files:**
- Create: `src/data/content.en.ts`, `src/i18n/locales.ts`, `src/i18n/LocaleContext.ts`
- Modify: `src/data/content.ts`, `src/App.tsx`, `src/main.tsx`, `src/components/ui/Button.tsx`, et dans `src/components/sections/` : `Header`, `Hero`, `Venn`, `Keywords`, `Approach`, `Work`, `Expertise`, `Career`, `Contact`
- Test: `src/data/content.en.test.ts`, `src/i18n/locales.test.ts`, `src/App.en.test.tsx`

**Interfaces (produites):**

```ts
// content.ts
export type Content = typeof content
export const SECTION_IDS: readonly SectionId[] // ['approche', 'travaux', 'expertise', 'parcours']

// content.en.ts
export const contentEn: Content

// locales.ts
export type Locale = 'fr' | 'en'
export const LOCALES: Record<Locale, {
  path: string; label: string; name: string
  ogLocale: string; ogImage: string; content: Content
}>
export function localeFromPath(pathname: string): Locale
export function isLocale(value: string): value is Locale

// LocaleContext.ts
export const LocaleContext: React.Context<Locale> // défaut : 'fr'
export function useLocale(): Locale
export function useContent(): Content
```

Valeurs de `LOCALES` :

| | `path` | `label` | `name` | `ogLocale` | `ogImage` |
|---|---|---|---|---|---|
| `fr` | `/` | `FR` | `Version française` | `fr_FR` | `/og-image.png` |
| `en` | `/en/` | `EN` | `English version` | `en_US` | `/og-image-en.png` |

- [ ] **Step 1: État de départ.** Run: `npm test && npm run lint && npx tsc -b`. Attendu : tout passe. Sinon, s'arrêter et le signaler.

- [ ] **Step 2: Écrire les tests**

```ts
// locales.test.ts
it.each([['/', 'fr'], ['/en/', 'en'], ['/en', 'en'], ['/english', 'fr']])('%s -> %s', (path, locale) =>
  expect(localeFromPath(path)).toBe(locale))

// content.en.test.ts
const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]))
  : typeof v
it('same structure as French', () => expect(shape(contentEn)).toEqual(shape(content)))
it('same anchors', () => expect(contentEn.nav.map((n) => n.id)).toEqual([...SECTION_IDS]))
it('keeps the key fact marker', () => expect(contentEn.work.featured.text).toContain(KEY_FACT_MARKER))
it('no French left', () =>
  expect(JSON.stringify(contentEn).replaceAll('Kévin', '')).not.toMatch(/[àâçéèêëîïôùûœ ]/i))

// App.en.test.tsx : rendu de <LocaleContext value="en"><App /></LocaleContext>
it('renders in English', () => {
  expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName(
    'I turn product needs into reliable AI platforms, shipped to production.')
  expect(screen.getByText('Product')).toBeInTheDocument() // Venn
  expect(document.body.textContent).toContain('(new tab)')
  expect(document.body.textContent).not.toMatch(/nouvel onglet|Produit|Fermer/)
})
it('keeps French anchors', () => {
  for (const id of SECTION_IDS) expect(document.getElementById(id)).not.toBeNull()
})
```

- [ ] **Step 3: Les lancer.** Run: `npm test`. Attendu : échec, modules introuvables.

- [ ] **Step 4: Compléter `content.ts`** avec `SECTION_IDS`, `Content` et deux clés, en reprenant à l'identique les textes d'`index.html` et de `Venn.tsx` :
  - `meta: { title, description, shareDescription, imageAlt, jobTitle, knowsAbout: string[] }`
  - `hero.venn: { product: 'Produit', ai: 'IA', front: 'Front' }`

- [ ] **Step 5: Créer `content.en.ts`** avec ces textes. `owner`, `profiles` et `contact.copyright` sont repris de `content`.

```ts
meta: {
  title: 'Kévin Joya — AI Product Engineer',
  description: 'Kévin Joya, AI Product Engineer: generative AI, agents, RAG and context engineering, backed by front-end expertise in Vue, React and Next.js.',
  shareDescription: 'I turn product needs into reliable AI platforms, shipped to production.',
  imageAlt: 'Kévin Joya, AI Product Engineer: three overlapping circles labelled Product, AI and Front.',
  jobTitle: 'AI Product Engineer',
  knowsAbout: ['Generative AI', 'Agentic AI', 'RAG', 'Context engineering', 'React', 'Vue', 'Next.js'],
},
nav: // ids inchangés
  ['Approach', 'Work', 'Expertise', 'Career'],
ui: {
  skip: 'Skip to content', mainNav: 'Main navigation', mobileNav: 'Mobile navigation',
  menu: 'Menu', close: 'Close', contact: 'Contact me', newTab: ' (new tab)', backToTop: 'Back to top',
},
hero: {
  before: 'I turn product needs into reliable ', highlight: 'AI platforms', after: ', shipped to production.',
  lead: 'AI Product Engineer: generative AI, agents, RAG and context engineering, backed by solid front-end skills in Vue, React and Next.js. I scope, I design, I ship.',
  primary: 'See my work',
  venn: { product: 'Product', ai: 'AI', front: 'Front' },
},
keywords: { label: 'Fields', items: ['Generative AI', 'Agentic AI', 'Context engineering', 'RAG', 'Agent skills', 'Agentic coding'] },
approach: {
  title: 'Product engineering in practice: from need to production.',
  steps: [
    { title: 'Scope', text: 'I start from the need, not the tech: Jira backlog, Confluence documentation, trade-offs.' },
    { title: 'Design the AI', text: 'Context engineering, RAG architecture, prompt engineering, agents and reusable skills with Claude Code, OpenCode and Kilo Code.' },
    { title: 'Ship', text: 'FastAPI and PostgreSQL APIs, Next.js and TypeScript front end, Docker, Terraform, GitLab CI/CD.' },
    { title: 'Secure', text: 'DevSecOps built into CI: Trivy, Gitleaks and Semgrep on every release.' },
  ],
},
work: {
  title: 'What I’ve built.',
  featured: {
    meta: 'CELAD · 2026 – present', title: 'Celad Academy',
    text: `Internal agentic LMS platform, enhanced with generative AI and used by ${KEY_FACT_MARKER}. I own the product end to end: requirements, backlog, architecture, deployment.`,
    keyFact: 'more than 700 users',
    tags: // identiques au français
    architecture: {
      label: 'Simplified architecture',
      summary: 'Simplified architecture: Next.js, React and TypeScript front end, then FastAPI and PostgreSQL API, then AI layer: chunking, embeddings, semantic search and Claude.',
      layers: ['Front end · Next.js, React, TypeScript', 'API · FastAPI, PostgreSQL'],
      ai: { title: 'AI layer', text: 'Chunking → embeddings → semantic search → Claude' },
    },
  },
  others: [ // tags identiques au français
    { meta: 'Ticket · 2024 – 2025', title: 'Ticket', text: 'I created a budgeting app and ran the product from front end to marketing: Vue 3 and TypeScript, React landing page, Google Ads, partner outreach. MVP in production.' },
    { meta: 'Ateme · 2025 – 2026', title: 'Migration to the Composition API', text: 'I lead the rewrite from the Options API to Vue 3 and build new views from mockups, in line with the design system.' },
  ],
},
expertise: {
  title: 'Three fields, one product mindset.', ai: 'Generative AI',
  specialtiesLabel: 'Specialties',
  specialties: ['Agentic AI', 'Context engineering', 'RAG', 'Agent skills', 'Anti-hallucination guardrails', 'Evaluation (evals)'],
  toolsLabel: 'Tools & expertise',
  tools: ['LLM', 'Prompt engineering', 'Embeddings', 'Structured JSON outputs', 'Few-shot', 'Semantic search', 'Agentic coding', 'Claude Code', 'OpenCode', 'Kilo Code', 'GitHub Copilot'],
  stacks: [
    { title: 'Front end and quality', items: ['Vue 2 and 3, Nuxt 2 and 3', /* 4 autres identiques */] },
    { title: 'Back end and DevOps', items: [/* identiques */] },
  ],
},
career: {
  title: 'Seven years of shipping products.', // sociétés identiques
  // period / role, dans l'ordre :
  // '2026 – present' Product Engineer ; '2025 – 2026' Front-end Developer ;
  // '2024 – 2025' Personal startup project ; '2022 – 2024' Front-end Developer ;
  // '2021 – 2022' Front-end Developer ; '2019' Full-stack Developer
},
contact: {
  title: 'Got an AI product to scope, build or ship?',
  linkedin: 'Message me on LinkedIn', github: 'View my GitHub',
},
```

- [ ] **Step 6: Créer `locales.ts` et `LocaleContext.ts`** selon les interfaces. `localeFromPath` n'accepte que `/en` et `/en/…`.

- [ ] **Step 7: Brancher les composants.** Remplacer chaque import de `content` par `useContent()`, appelé dans le composant. Les valeurs dérivées au niveau du module (`GROUPS` d'Expertise, `textBefore`/`textAfter` de Work, `LABELS` de Venn) passent dans le composant. Dans `Header`, `NAV_IDS` devient `SECTION_IDS` : le hook exige un tableau stable.

- [ ] **Step 8: Brancher `main.tsx`.** Si la page est prérendue (`root.hasChildNodes()`), lire la langue dans `document.documentElement.lang`, validée par `isLocale`. Sinon (développement), utiliser `localeFromPath(location.pathname)` et l'écrire dans `document.documentElement.lang`. Entourer `<App />` de `<LocaleContext value={locale}>`.

- [ ] **Step 9: Vérifier.** Run: `npm test && npm run lint && npx tsc -b`. Attendu : tout passe, tests français compris.

---

### Task 2: Switch dans l'en-tête

**Files:**
- Create: `src/components/ui/LanguageSwitch.tsx`, `src/components/ui/LanguageSwitch.module.css`
- Modify: `src/hooks/useActiveSection.ts`, `src/components/sections/Header.tsx`, `src/components/sections/Header.module.css`, `src/styles/global.css`
- Test: `src/components/ui/LanguageSwitch.test.tsx`, `src/components/sections/Header.test.tsx` (ajouts)

**Interfaces:**
- Consumes: `LOCALES`, `useLocale()`, `SECTION_IDS`
- Produces: `LanguageSwitch({ anchor }: { anchor: string | null })` ; `useActiveSection<T extends string>(ids: readonly T[]): T | null`

- [ ] **Step 1: Écrire les tests**

```tsx
// LanguageSwitch.test.tsx
it('links to the English page', () => {
  render(<LanguageSwitch anchor={null} />)
  const link = screen.getByRole('link', { name: 'EN – English version' })
  expect(link).toHaveAttribute('href', '/en/')
  expect(link).toHaveAttribute('hreflang', 'en')
  expect(link).toHaveAttribute('lang', 'en')
})
it('links back to French and keeps the section', () => {
  render(<LocaleContext value="en"><LanguageSwitch anchor="travaux" /></LocaleContext>)
  expect(screen.getByRole('link', { name: 'FR – Version française' })).toHaveAttribute('href', '/#travaux')
})

// Header.test.tsx
it('switch is in the open menu and reachable by keyboard', async () => {
  const { user } = await openMenu() // focus sur « Fermer »
  const link = within(screen.getByRole('dialog')).getByRole('link', { name: /English version/ })
  await user.tab({ shift: true })
  expect(link).toHaveFocus()
})
it('switch keeps the contact section', () => {
  // simuler IntersectionObserver comme dans useActiveSection.test.ts,
  // ajouter un élément #contact au document, notifier son intersection, puis :
  expect(within(screen.getByRole('banner')).getByRole('link', { name: /English version/ }))
    .toHaveAttribute('href', '/en/#contact')
})
```

- [ ] **Step 2: Les lancer.** Run: `npm test`. Attendu : échec.

- [ ] **Step 3: Implémenter `LanguageSwitch`.** Un `<a>` contenant `label`, puis ` – ${name}` dans un `<span className="sr-only">`. Style : 44 × 44 px minimum, rayon 999px, `600 15px/1.2 var(--font-body)` ; survol fond `--chip`, texte `--accent2` ; dans `.dark`, survol fond `--line-dark`, texte `--light`.

- [ ] **Step 4: Adapter le hook et l'en-tête.**
  - Rendre `useActiveSection` générique. Dans `Header`, lui passer une constante de module `[...SECTION_IDS, 'contact'] as const` et transmettre le résultat à `LanguageSwitch`.
  - En-tête : le logo, puis un conteneur `.actions` (flex, centré, `gap: 12px`) avec la nav, le switch et le bouton « Menu ».
  - Menu ouvert : le logo, puis `.actions` avec le switch et « Fermer ».

- [ ] **Step 5: Ajuster le responsive** dans `Header.module.css` :
  - `@media (width < 900px)` : `.nav { gap: 18px }`
  - `@media (width < 360px)` : `.header { gap: 8px }`, `.actions { gap: 2px }`, `.logo { font-size: 19px; gap: 8px }`, `.menuButton { padding-inline: 12px }`

- [ ] **Step 6: Ajouter le fondu** dans `global.css` :

```css
@media (prefers-reduced-motion: no-preference) {
  @view-transition {
    navigation: auto;
  }
}
```

- [ ] **Step 7: Vérifier.** Run: `npm test && npm run lint && npx tsc -b`. Attendu : tout passe.

---

### Task 3: Deux pages prérendues et SEO

**Files:**
- Create: `src/Head.tsx`, `public/og-image-en.png`
- Modify: `index.html`, `src/entry-server.tsx`, `scripts/prerender.mjs`
- Test: `src/entry-server.test.tsx` (ajouts)

**Interfaces:**
- Consumes: `LOCALES`, `Locale`, `LocaleContext`
- Produces:
  - `Head({ locale, siteUrl }: { locale: Locale; siteUrl: string })`
  - `render(locale?: Locale): string`, `'fr'` par défaut
  - `renderPage(template: string, locale: Locale, siteUrl: string): string`
  - `LOCALES`, réexporté par `entry-server.tsx`

- [ ] **Step 1: Écrire les tests**

```tsx
const template = readFileSync('index.html', 'utf8')
const SITE = 'https://example.com'
const parse = (locale: Locale) =>
  new DOMParser().parseFromString(renderPage(template, locale, SITE), 'text/html')

it.each([
  ['fr', '/', 'Kévin Joya — Product Engineer IA', '/og-image.png'],
  ['en', '/en/', 'Kévin Joya — AI Product Engineer', '/og-image-en.png'],
] as const)('%s page head', (locale, path, title, image) => {
  const doc = parse(locale)
  const attr = (selector: string, name: string) => doc.querySelector(selector)?.getAttribute(name)
  expect(doc.documentElement.lang).toBe(locale)
  expect(doc.querySelectorAll('title')).toHaveLength(1)
  expect(doc.title).toBe(title)
  expect(attr('link[rel=canonical]', 'href')).toBe(SITE + path)
  expect(attr('meta[property="og:url"]', 'content')).toBe(SITE + path)
  expect(attr('meta[property="og:image"]', 'content')).toBe(SITE + image)
  expect(attr('link[hreflang=fr]', 'href')).toBe(`${SITE}/`)
  expect(attr('link[hreflang=en]', 'href')).toBe(`${SITE}/en/`)
  expect(attr('link[hreflang=x-default]', 'href')).toBe(`${SITE}/`)
  expect(JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!).url).toBe(SITE + path)
  expect(doc.querySelector('#root h1')).not.toBeNull()
})
it('English page has no French or placeholder left', () => {
  const html = renderPage(template, 'en', SITE)
  expect(html).not.toMatch(/__SITE_URL__|Product Engineer IA|plateformes|Je transforme/)
})
it('throws when a marker is missing', () =>
  expect(() => renderPage('<html lang="fr"></html>', 'en', SITE)).toThrow())
```

- [ ] **Step 2: Les lancer.** Run: `npm test`. Attendu : échec, `renderPage` absent.

- [ ] **Step 3: Préparer `index.html`.** Garder `charset`, `viewport`, `theme-color` et l'icône. Remplacer tout le reste du `<head>` par :

```html
<!-- head:start : remplacé au build par src/Head.tsx, dans chaque langue -->
<title>Kévin Joya — Product Engineer IA</title>
<!-- head:end -->
```

- [ ] **Step 4: Créer `Head.tsx`.** Reprendre toutes les balises retirées d'`index.html`, avec les textes de `content.meta`. Ajouter les trois liens `hreflang` et `og:locale:alternate`. JSON-LD via `dangerouslySetInnerHTML`. `Head.tsx` n'est importé que par `entry-server.tsx`.

- [ ] **Step 5: Implémenter `renderPage`.** Il remplace `<html lang="fr">`, le bloc `head:start`…`head:end` (rendu avec `renderToStaticMarkup`) et `<div id="root"></div>`. Lever une erreur si un repère manque. Utiliser des fonctions de remplacement (`replace(x, () => y)`) pour qu'un `$` dans un texte reste intact.

- [ ] **Step 6: Adapter `prerender.mjs`.** Lire le modèle une seule fois, avant toute écriture. Pour chaque langue, écrire `dist${path}index.html`, en créant le dossier. Le sitemap liste les deux adresses, chacune avec ses `xhtml:link rel="alternate"` (`fr`, `en`, `x-default`) et l'espace de noms `xmlns:xhtml="http://www.w3.org/1999/xhtml"`.

- [ ] **Step 7: Créer `public/og-image-en.png`,** 1200 × 630, même composition que `public/og-image.png`. Textes : « AI PRODUCT ENGINEER », « Kévin Joya », « From product needs to **AI platforms** in production. », cercles « Product », « AI », « Front », « PE », bandeau « Generative AI », « Agentic AI », « Context engineering », « RAG », « Agent skills ». Capture Chrome d'un HTML temporaire hors du dépôt, avec les polices de `node_modules/@fontsource*`. Comparer les deux images à l'œil.

- [ ] **Step 8: Vérifier.** Run: `npm test && npm run lint && npm run build && grep -c 'lang="en"' dist/en/index.html && grep -rL __SITE_URL__ dist/index.html dist/en/index.html dist/sitemap.xml`. Attendu : tout passe, un compte d'au moins 1, et les trois fichiers listés.

---

### Task 4: Vérification dans le navigateur

**Files:** aucun, sauf correction nécessaire.

- [ ] **Step 1:** Run: `npm run build && npm run preview`, puis contrôler `/`, `/en/` et `/en`. Attendu : aucune erreur de console ni d'hydratation. `/en` peut afficher le français en local (repli de Vite), mais sans erreur.
- [ ] **Step 2:** Aux largeurs 320, 390, 768, 900 et 1440 px, dans les deux langues, menu ouvert puis fermé sous 768 px. Attendu : `document.documentElement.scrollWidth <= innerWidth`, et aucun élément de l'en-tête coupé.
- [ ] **Step 3:** Cliquer sur le switch depuis le haut, Travaux et Contact, puis utiliser Retour. Attendu : même section, bonne langue. Si l'arrivée sur une ancre défile visiblement depuis le haut, limiter `scroll-behavior: smooth` aux clics internes.
- [ ] **Step 4:** Refaire le switch avec `prefers-reduced-motion: reduce` (aucun fondu), puis sans JavaScript (le lien mène à `/en/`).
- [ ] **Step 5:** Comparer la page française avant et après, à 390 et 1440 px. Attendu : seul l'en-tête change.
- [ ] **Step 6:** Run: `npm run dev`, ouvrir `/en/`. Attendu : page en anglais.
- [ ] **Step 7:** Faire relire les textes anglais à Kévin. Après la mise en ligne, qu'il demande, vérifier que `/en` et `/en/` s'affichent en anglais.
