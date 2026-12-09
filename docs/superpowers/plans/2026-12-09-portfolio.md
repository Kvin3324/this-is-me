# Portfolio Kévin Joya — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un portfolio d'une page en Vite, React et TypeScript, fidèle à la maquette finale : responsive, accessible WCAG 2.2 AA, statique.

**Architecture:** Un composant par section, avec tous les textes dans `src/data/content.ts` (source unique). Les styles passent par des CSS Modules et des variables CSS (`tokens.css`). La maquette `docs/design/mockup.dc.html` est la référence visuelle : on recopie ses valeurs CSS en remplaçant `@container` par `@media` (mêmes seuils) et les unités `cqi` par `vw`.

**Tech Stack:** Vite, React 19, TypeScript strict, CSS Modules, Vitest, Testing Library, jsdom, ESLint et Prettier, @fontsource.

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-design.md`. Référence visuelle : `docs/design/mockup.dc.html` (page) et `docs/design/states.dc.html` (états interactifs).

## Global Constraints

- Node 22 (`.nvmrc` = `22`) ; la version 18, par défaut sur la machine, ne fait pas tourner Vite.
- Aucune donnée personnelle hors « Kévin Joya » : pas d'email, de ville ni de téléphone. Les seuls liens externes sont `https://github.com/Kvin3324` et `https://www.linkedin.com/in/k%C3%A9vin-joya-5b6250133/`.
- Typographie française : une espace insécable (U+00A0) avant `:` et `?` dans tout le texte affiché.
- Palette unique « Lin & cacao » :
  - `--ground #F1ECE4`, `--accent #2A1710`, `--accent-h #94452A`, `--accent2 #94452A`
  - `--line #DDD2C2`, `--chip #E4DACB`, `--exp #DCCAAE`
  - texte `#1F1410`, texte secondaire `#6B5648`, fonds sombres `#2A1710`, texte clair `#FBF5EC`
  - orange `#FF6B3D`, ambre `#F2A93B`, rose `#D6456B`, pêche `#FFB08F`, lignes sur fond sombre `#5A3A2B`, `#D9C3B0`
- Polices auto-hébergées : `@fontsource-variable/bricolage-grotesque` (titres), `@fontsource/hanken-grotesk` 400/500/600 (texte), `@fontsource/jetbrains-mono` 500 (dates et étiquettes). Aucune requête vers Google.
- Seuils responsive : `max-width: 899px`, `767px` et `599px`, repris de la maquette.
- Une seule animation : l'assemblage et l'écart des cercles du hero. Pas d'animation d'entrée sur les sections. Tout mouvement est coupé sous `prefers-reduced-motion: reduce`.
- Zones tactiles ≥ 44 px ; `:focus-visible` avec un contour de 3 px (`#1F1410`, ou `#FFB08F` sur fond sombre).
- Icônes en SVG inline avec `aria-hidden="true"`, jamais de caractère Unicode utilisé comme icône. Exception : les flèches → du schéma d'architecture, qui font partie du texte.
- Pas de bibliothèque d'interface ni de gestionnaire d'état. Hooks React uniquement.

## Review Focus

1. Menu mobile ouvert, puis fenêtre élargie au-delà de 767 px : le panneau se ferme et le défilement de la page est rétabli (test dans la tâche 4).
2. Menu ouvert : la page derrière ne défile pas ; à la fermeture, le défilement revient et le focus retourne sur le bouton « Menu » (test dans la tâche 4).
3. Clic sur une ancre du menu : le titre de la section n'est pas caché sous l'en-tête collant (`scroll-margin-top: 84px` ; vérification manuelle dans la tâche 8).
4. Écran de 320 px : aucun débordement horizontal (vérification manuelle dans la tâche 8).
5. Un deux-points ou un point d'interrogation précédé d'une espace normale peut couper la ligne avant le signe (test dans la tâche 8).

---

### Task 1: Socle du projet

**Files:**
- Create: `package.json`, `.nvmrc`, `vite.config.ts`, `tsconfig.json`, `eslint.config.js`, `.prettierrc`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/styles/tokens.css`, `src/styles/global.css`, `src/test/setup.ts`
- Test: `src/App.test.tsx`

**Interfaces:**
- Produces: `App(): JSX.Element` ; les variables CSS de « Global Constraints » sur `:root` ; les classes globales `.wrap` (max 1200 px, marges latérales de 32 px, 20 px sous 600 px), `.sr-only` et `.mono`.

- [ ] **Step 1:** `git init` ; `npm create vite@latest . -- --template react-ts` sous Node 22 ; installer `vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event` et les trois paquets de polices. Configurer Vitest dans `vite.config.ts` (`environment: 'jsdom'`, `setupFiles: './src/test/setup.ts'`) et passer TypeScript en `strict: true`.
- [ ] **Step 2: Test qui échoue**, `src/App.test.tsx` : `renders main landmark` vérifie que `screen.getByRole('main')` existe.
- [ ] **Step 3:** `npx vitest run` doit échouer, l'App générée par Vite n'ayant pas de `<main>`.
- [ ] **Step 4:** `App` rend `<main id="contenu"></main>`. Écrire `tokens.css` (valeurs de Global Constraints) et `global.css` en reprenant de la maquette :
  - le reset en `:where()` et la règle `:focus-visible` ;
  - `::selection` (cacao sur fond clair, ambre dans `.dark`) ;
  - `accent-color`, `caret-color` et `scrollbar-color: #94452A #F1ECE4` ;
  - `html { scroll-behavior: smooth }`, coupé sous `prefers-reduced-motion` ;
  - les classes `.sr-only`, `.wrap` et `.mono`.

  Importer les polices et les deux CSS dans `main.tsx`.
- [ ] **Step 5:** `npx vitest run` passe ; `npm run build` réussit.
- [ ] **Step 6:** `git add -A && git commit -m "chore: socle Vite React TS, tokens, polices"`

### Task 2: Contenu typé

**Files:**
- Create: `src/data/content.ts`
- Test: `src/data/content.test.ts`

**Interfaces:**
- Produces (types exportés et constante `content`) :
  - `NavItem { id: SectionId; label: string }`, avec `SectionId = 'approche' | 'travaux' | 'expertise' | 'parcours'`
  - `ExternalLink { label: string; href: string }`
  - `Step { title: string; text: string }`
  - `Project { meta: string; title: string; text: string; tags: string[] }`
  - `Career { period: string; company: string; role: string }`
  - `content: { nav: NavItem[]; hero: { before: string; highlight: string; after: string; lead: string }; keywords: string[]; approach: { title: string; steps: Step[] }; work: { title: string; featured: Project & { keyFact: string; architecture: string[]; aiLayer: string }; others: Project[] }; expertise: { title: string; specialties: string[]; tools: string[]; front: string[]; back: string[] }; career: { title: string; items: Career[] }; contact: { title: string; links: { linkedin: ExternalLink; github: ExternalLink } } }`
- Textes : recopiés tels quels depuis `docs/design/mockup.dc.html`, espaces insécables comprises. `featured.text` contient le marqueur `{keyFact}` ; `keyFact = 'plus de 700 utilisateurs'`.

- [ ] **Step 1: Tests qui échouent**, `content.test.ts` :
  - `nav has 4 items` : `content.nav.map(n => n.id)` vaut `['approche','travaux','expertise','parcours']`.
  - `approach has 4 steps` : longueur 4, titres `['Cadrer','Concevoir l’IA','Livrer','Sécuriser']`.
  - `expertise counts` : `specialties.length === 6`, `tools.length === 11`.
  - `career has 6 items` : la première entreprise est `'CELAD'`, la dernière `'Purchease'`.
  - `others` : titres `['Ticket','Migration vers la Composition API']`, méta du premier `'Ticket · 2024 – 2025'`.
  - `no personal data` : `JSON.stringify(content)` ne contient ni `@`, ni `Paris`, ni `mobilité`.
  - `external links are https` : les deux `href` commencent par `https://`.
- [ ] **Step 2:** `npx vitest run src/data` échoue, le module n'existant pas.
- [ ] **Step 3:** écrire `content.ts`.
- [ ] **Step 4:** les tests passent.
- [ ] **Step 5:** `git add src/data && git commit -m "feat: contenu typé"`

### Task 3: Composants d'interface de base

**Files:**
- Create: `src/components/ui/Button.tsx`, `Button.module.css`, `Chip.tsx`, `Chip.module.css`, `ExternalIcon.tsx`
- Test: `src/components/ui/Button.test.tsx`

**Interfaces:**
- Produces :
  - `Button({ href, variant, external?, size?, children }): JSX.Element`, avec `variant: 'main' | 'ghost' | 'accent' | 'light'` et `size?: 'sm'`. Rend toujours un `<a>`. Si `external` vaut true, il ajoute `target="_blank"`, `rel="noopener noreferrer"`, l'`ExternalIcon` et `<span className="sr-only"> (nouvel onglet)</span>`.
  - `Chip({ tone?, children })`, avec `tone?: 'default' | 'hot' | 'dim'`, rend un `<li>`.
  - Styles : ceux de `.btn*` et `.chip*` dans la maquette (hauteur minimale de 48 px, 44 px pour `sm` ; survol avec `translateY(-1px)` ; l'icône se décale de `(2px, -2px)` au survol).

- [ ] **Step 1: Test qui échoue**, `external button` : `render(<Button href="https://x.y" variant="accent" external>LinkedIn</Button>)`. On attend un rôle `link` de nom `/LinkedIn \(nouvel onglet\)/`, `target` = `_blank` et `rel` = `noopener noreferrer`.
- [ ] **Step 2: Test qui échoue**, `internal button` : avec `href="#contact"` et sans `external`, `target` est absent.
- [ ] **Step 3:** les tests échouent ; implémenter ; les tests passent.
- [ ] **Step 4:** `git add src/components/ui && git commit -m "feat: Button et Chip"`

### Task 4: En-tête collant, menu mobile, section active

**Files:**
- Create: `src/hooks/useActiveSection.ts`, `src/hooks/useMobileMenu.ts`, `src/components/sections/Header.tsx`, `Header.module.css`
- Test: `src/components/sections/Header.test.tsx`, `src/hooks/useActiveSection.test.ts`

**Interfaces:**
- Consumes : `content.nav`, `Button`.
- Produces :
  - `useActiveSection(ids: SectionId[]): SectionId | null` : un `IntersectionObserver` avec `rootMargin: '-45% 0px -50% 0px'`, qui observe aussi `top` et `contact` (dans ce cas la valeur est `null`).
  - `useMobileMenu(): { open: boolean; toggle(): void; close(): void; buttonRef: RefObject<HTMLButtonElement> }` :
    - Échap ferme le menu et rend le focus au bouton ;
    - `document.body.style.overflow = 'hidden'` tant que le menu est ouvert, rétabli à la fermeture ;
    - le menu se ferme quand `matchMedia('(min-width: 768px)')` devient vrai.
  - `Header(): JSX.Element` : `<div class="bar">` collant contenant `<header>`, le logo, `<nav aria-label="Navigation principale">` avec un `aria-current="true"` sur le lien actif, le bouton « Menu » (`aria-expanded`, `aria-controls="menu-mobile"`) et le panneau `#menu-mobile` (liens numérotés 01 à 04, LinkedIn et GitHub). Styles : `.bar`, `.hdr`, `.lnk`, `.menu-btn`, `.panel*` de la maquette. Le panneau est en `position: fixed; inset: 0`.

- [ ] **Step 1: Tests qui échouent** (`Header.test.tsx`) :
  - `toggles menu` : un clic sur « Menu » passe `aria-expanded` à `"true"` et affiche le panneau.
  - `escape closes and restores focus` : avec le menu ouvert, `userEvent.keyboard('{Escape}')` le ferme et le focus revient sur « Menu ».
  - `link click closes` : un clic sur le lien « Travaux » du panneau le ferme.
  - `locks scroll` : menu ouvert, `document.body.style.overflow === 'hidden'` ; menu fermé, `''`.
  - `closes on desktop breakpoint` : `matchMedia` simulé ; quand on déclenche `change` avec `matches: true`, le panneau se ferme.
- [ ] **Step 2: Test qui échoue** (`useActiveSection.test.ts`) : `IntersectionObserver` simulé ; une entrée `{ isIntersecting: true, target: { id: 'travaux' } }` fait retourner `'travaux'`, une entrée sur `contact` fait retourner `null`.
- [ ] **Step 3:** les tests échouent ; implémenter ; les tests passent.
- [ ] **Step 4:** `git add src && git commit -m "feat: en-tête collant, menu mobile, section active"`

### Task 5: Hero, cercles et bandeau de mots-clés

**Files:**
- Create: `src/components/sections/Hero.tsx`, `Hero.module.css`, `Venn.tsx`, `Venn.module.css`, `Keywords.tsx`, `Keywords.module.css`
- Test: `src/components/sections/Hero.test.tsx`

**Interfaces:**
- Consumes : `content.hero`, `content.keywords`, `Button`.
- Produces :
  - `Hero()` : `<section id="top">` avec un `h1` dont `content.hero.highlight` est enveloppé dans `<span class="hl">`, le texte d'introduction, les boutons « Voir mes travaux » (`main`) et « Me contacter » (`ghost`, `#contact`), puis `<Venn />`.
  - `Venn()` : un SVG `viewBox="0 0 440 440"`, `aria-hidden`, cercles et libellés aux positions exactes de la maquette. Animation : `@keyframes` v1, v2 et v3 en `backwards` sur 1,6 s avec `cubic-bezier(.16,1,.3,1)` ; écart au survol ; largeur maximale de 440 px, 320 px sous 900 px, 260 px sous 600 px.
  - `Keywords()` : une liste avec `aria-label="Domaines"`.

- [ ] **Step 1: Tests qui échouent** :
  - `h1 text` : le nom accessible du heading de niveau 1 vaut `'Je transforme des besoins produit en plateformes IA fiables, déployées en production.'`.
  - `venn hidden from AT` : `container.querySelector('svg')` a `aria-hidden="true"`.
  - `keywords` : la liste « Domaines » contient 6 éléments.
- [ ] **Step 2:** les tests échouent ; implémenter ; les tests passent.
- [ ] **Step 3:** `git add src && git commit -m "feat: hero, cercles animés, bandeau"`

### Task 6: Approche et Travaux

**Files:**
- Create: `src/components/sections/Approach.tsx`, `Approach.module.css`, `Work.tsx`, `Work.module.css`, `src/components/ui/SectionTitle.tsx`
- Test: `src/components/sections/Work.test.tsx`

**Interfaces:**
- Consumes : `content.approach`, `content.work`, `Chip`.
- Produces :
  - `SectionTitle({ id, children })` : un `h2` aux styles `.h2` de la maquette.
  - `Approach()` : section `.dark` avec `<ol>` ; chaque étape a un point sur la ligne, sans numéro. La ligne est horizontale, puis verticale sous 900 px.
  - `Work()` : le projet principal sans carte (`.feat`, séparé du reste par un trait). Le texte remplace `{keyFact}` par `<strong class="key">`. Le schéma est un `role="img"` dont l'`aria-label` résume les trois couches, avec des flèches en SVG. Suivent les cartes Ticket et Ateme.

- [ ] **Step 1: Tests qui échouent** :
  - `key fact is strong` : `screen.getByText('plus de 700 utilisateurs').tagName === 'STRONG'`.
  - `architecture is an image` : `getByRole('img', { name: /Architecture simplifiée/ })`.
  - `two other projects` : deux `article` contiennent les headings `'Ticket'` et `'Migration vers la Composition API'`.
  - `approach list` (dans `Work.test.tsx` ou un fichier voisin) : `getAllByRole('listitem')` dans la section Approche en compte 4.
- [ ] **Step 2:** les tests échouent ; implémenter ; les tests passent.
- [ ] **Step 3:** `git add src && git commit -m "feat: approche et travaux"`

### Task 7: Expertise et Parcours

**Files:**
- Create: `src/components/sections/Expertise.tsx`, `Expertise.module.css`, `Career.tsx`, `Career.module.css`
- Test: `src/components/sections/Expertise.test.tsx`

**Interfaces:**
- Consumes : `content.expertise`, `content.career`, `Chip`, `SectionTitle`.
- Produces :
  - `Expertise()` : fond `var(--exp)`. La carte sombre « IA générative » contient deux groupes, « Spécialités » (pastilles `hot`) et « Outils & expertise » (pastilles `dim`), chacun précédé d'une pastille de légende colorée. La carte blanche `.split` contient « Front et qualité » et « Back et DevOps » ; elle passe sur une colonne sous 600 px.
  - `Career()` : `<ol>` dont chaque ligne contient la période (mono, `--accent2`), l'entreprise (police des titres, 24 à 32 px) puis l'intitulé (gris), en grille `140px max-content 1fr` ; une seule colonne sous 600 px.

- [ ] **Step 1: Tests qui échouent** :
  - `groups` : les textes `'Spécialités'` et `'Outils & expertise'` existent, et la liste qui suit chacun compte respectivement 6 et 11 `listitem`.
  - `career rows` : la liste du parcours a 6 éléments, et le premier contient `'CELAD'` et `'Product Engineer'`.
- [ ] **Step 2:** les tests échouent ; implémenter ; les tests passent.
- [ ] **Step 3:** `git add src && git commit -m "feat: expertise et parcours"`

### Task 8: Contact, assemblage, vérifications finales

**Files:**
- Create: `src/components/sections/Contact.tsx`, `Contact.module.css`, `README.md`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

**Interfaces:**
- Consumes : toutes les sections précédentes.
- Produces :
  - `Contact()` : `<footer id="contact">` sombre ; `h2` de 44 à 96 px avec `letter-spacing: -.035em` ; boutons LinkedIn (`accent`, `external`) et GitHub (`light`, `external`) ; cercles en contour sur la droite, masqués sous 900 px ; pied de page avec `© 2026 Kévin Joya` et un lien « Haut de page » (`#top`, flèche en SVG).
  - `App` : un lien d'évitement « Aller au contenu » (`#contenu`), `Header`, puis `<main id="contenu">` (Hero, Keywords, Approach, Work, Expertise, Career), puis `Contact`.

- [ ] **Step 1: Tests qui échouent** (`App.test.tsx`) :
  - `landmarks` : on trouve `banner`, `main` et `contentinfo`, et exactement un heading de niveau 1.
  - `skip link` : le premier lien de la page a `href="#contenu"`.
  - `french spacing` : aucun nœud texte de `document.body` ne correspond à `/ [:?]/`, avec une espace normale U+0020 avant le signe (parcourir avec un `TreeWalker`).
  - `no personal data` : `document.body.textContent` ne contient ni `@`, ni `Paris`.
- [ ] **Step 2:** les tests échouent ; implémenter ; tous les tests passent (`npx vitest run`).
- [ ] **Step 3:** `npm run lint` et `npm run build` sans erreur.
- [ ] **Step 4, vérification manuelle** avec `npm run dev` :
  - largeurs 320, 390, 834 et 1360 px sans défilement horizontal ;
  - clic sur chaque lien du menu : titre visible sous l'en-tête ;
  - Tab depuis le haut : le lien d'évitement apparaît en premier ;
  - avec `prefers-reduced-motion` émulé, les cercles ne bougent pas.
- [ ] **Step 5:** `README.md` : présentation, stack, `nvm use`, `npm i`, `npm run dev`, `npm test`, `npm run build`.
- [ ] **Step 6:** `git add -A && git commit -m "feat: contact, assemblage, README"`

## Après le plan

Lancer `/impeccable audit` puis `/impeccable polish` sur le site qui tourne en local.
