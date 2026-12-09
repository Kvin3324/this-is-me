# Portfolio Kévin Joya — design

Source : maquette « Portfolio Kévin Joya — Product Engineer IA » (artifact claude.ai `JoCiVitDsCXzhJx3DCWpQf`).

## Intention
Site vitrine une page pour recruteurs et clients : comprendre le profil Product Engineer IA, voir les travaux, rejoindre GitHub ou LinkedIn. Le code est public sur GitHub et sert aussi de démonstration de qualité React.

## Objectifs
- Fidèle à la maquette (contenu, palette, typographies, ordre des sections).
- Responsive propre de 320 px à 1440 px+.
- Accessible WCAG 2.2 AA.
- Performant : Lighthouse ≥ 95 sur les 4 axes.
- Code lisible : clean code, DRY, KISS.

## Non-objectifs
Pas de back-end, CMS, formulaire, i18n, mode sombre, analytics ni bibliothèque d'interface.

## Anti-objectifs
- Aucune donnée personnelle hors « Kévin Joya » : pas d'email, de ville ni de téléphone.
- Aucun texte de remplissage (`[Chiffre clé]`).
- Aucun débordement horizontal, quelle que soit la largeur.

## Changements par rapport à la maquette
- Les blocs `[Chiffre clé]` sont supprimés. « 700+ utilisateurs » devient la statistique mise en avant de Celad Academy.
- Le bouton email est supprimé. Le pied de page affiche « © 2026 Kévin Joya », sans « Paris ». Le bouton « Me contacter » de l'en-tête mène à la section Contact, dont l'action principale est LinkedIn.
- Contact : liens GitHub et LinkedIn conservés, avec `target="_blank" rel="noopener noreferrer"`.
- Les cercles du hero sont redessinés en SVG inline (`viewBox`), libellés compris, `aria-hidden`. Ils s'adaptent sans casser. Sous 900 px, ils passent sous le texte.
- Couleurs : palette conservée. Chaque paire texte/fond est vérifiée au calcul de contraste (≥ 4,5:1 pour le texte normal, ≥ 3:1 pour le gros texte) ; seules les paires en échec sont foncées.

## Décisions issues de la critique
- Couleur de la section Expertise : rose poudré `#F6CFCB` (remplacé par le sable en passe 4).
- Plus de petits titres en majuscules au-dessus des titres de section.
- Parcours : une ligne par poste (date, entreprise, intitulé).
- Mots-clés anglais conservés, et toutes les pastilles gardées.
- Aucune mention de poste recherché ni de disponibilité.
- Hero : « Voir mes travaux » et « Me contacter ».
- En-tête collant translucide, section en cours soulignée (`aria-current`, via IntersectionObserver).
- Liens externes : icône flèche en SVG, plus « (nouvel onglet) » lu par les lecteurs d'écran.
- Titre du hero : « … plateformes IA fiables, déployées en production. »
- Pas de captures ni de liens vers les projets (projets confidentiels).

## Passe 3 (critique G à L)
- Palette « lin et cacao » (choisie) : fond `#F1ECE4`, accent `#2A1710` (survol `#4A2E22`), traits `#DDD2C2`, pastilles `#E4DACB`. Toutes les couleurs passent par des variables CSS.
- Celad Academy sans carte extérieure : posé sur le fond et séparé du reste par un trait ; seul le schéma reste encadré.
- Le chiffre clé est intégré à la phrase : « utilisée par **plus de 700 utilisateurs** », en gras avec un surlignage ambre.
- Parcours : intitulé du poste juste après le nom de l'entreprise.
- Approche : un point sur la ligne, sans numéro.
- IA générative : deux groupes, « Spécialités » et « Outils et pratiques ».

## Passe 4 (critique M à Q)
- Seconde teinte d'accent, un terracotta sourd `#94452A` : dates du Parcours, survol et lien actif de la navigation, soulignement, flèches du schéma, survol du bouton principal, barre de défilement.
- Expertise sur fond sable `#DCCAAE`.
- Ticket et Ateme restent en cartes.
- Sélection de texte : cacao sur fond clair, ambre sur fond sombre.
- Libellé du second groupe de pastilles : « Outils & expertise ».

## Responsive
- **Mobile (< 768 px)** :
  - En-tête : nom et bouton « Menu ». Le panneau plein écran a `aria-expanded`, se ferme avec Échap, au clic sur un lien ou avec le bouton, et le focus revient sur le bouton.
  - Une colonne partout. Dans le parcours, la date passe au-dessus de chaque expérience.
  - Boutons pleine largeur, cibles d'au moins 44 px.
- **Tablette et desktop** : grilles fluides `auto-fit`, comme dans la maquette.
- Bandeau de mots-clés : retour à la ligne propre, alignement centré sur mobile.

## Finitions
- Survols harmonisés et `:focus-visible` marqué.
- Un seul moment animé : les trois cercles du hero s'assemblent au chargement et s'écartent au survol (ease-out exponentiel), coupés par `prefers-reduced-motion`. Pas d'animation d'entrée sur les sections.
- Éléments du navigateur aux couleurs du site : `::selection`, `accent-color`, `caret-color`, `scrollbar-color`.
- Approche : 4 étapes reliées par une ligne (verticale sous 900 px). Expertise : carte IA et une carte Front + Back sur deux colonnes. Parcours : entreprise dans la police des titres, intitulé à droite. Contact : grand titre (96 px maximum), cercles en contour, pied de page avec « Haut de page ».
- Hero : sans la pastille « Product Engineer » ni la ligne de mots-clés.
- Défilement fluide vers les ancres ; lien « Aller au contenu » pour le clavier.

## Stack (validée)
- Vite + React + TypeScript strict. Node 22 (`.nvmrc`), car Node 18, la version par défaut de la machine, ne fait pas tourner Vite.
- CSS Modules et variables CSS pour les tokens (couleurs, espacements, rayons, typographie).
- Polices auto-hébergées via `@fontsource` : Bricolage Grotesque (titres), Hanken Grotesk (texte), JetBrains Mono (dates et étiquettes).
- ESLint et Prettier ; Vitest et Testing Library pour le menu mobile et la structure accessible (landmarks, titres).
- `npm run dev` en local ; `npm run build` produit un site statique déployable sur GitHub Pages ou Vercel.

## Approches envisagées
1. **Vite + React + TS** : choisi. Uniquement du front, React mis en vitrine, simple.
2. Astro : plus rapide (HTML statique sans JS), mais montre moins React.
3. Next.js : React avec HTML pré-généré, mais plus lourd que nécessaire pour une seule page.

## Structure
```
src/
  data/content.ts      tous les textes et listes (source unique)
  styles/tokens.css    variables
  styles/global.css    reset, typographie, focus
  components/ui/       Button, Chip, Card, SectionHeading
  components/sections/ Header, Hero, Keywords, Approach, Work, Expertise, Career, Contact, Footer
  hooks/useReveal.ts
  App.tsx, main.tsx
```

## Laissé au builder
Nommage interne, valeurs exactes des contrastes corrigés, breakpoints fins.
