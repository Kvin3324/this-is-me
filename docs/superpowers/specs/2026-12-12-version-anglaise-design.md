# Version anglaise du portfolio — design

Remplace le non-objectif « i18n » de `2026-12-09-portfolio-design.md`.

## Intention
Permettre aux personnes qui ne lisent pas le français de lire le portfolio, avec un switch fluide, sobre et standard, sans rien casser côté français.

## Objectifs
- `/` en français, `/en/` en anglais : deux vraies pages prérendues, partageables et indexables.
- Switch « A » : un seul lien qui affiche la langue cible (« EN » ou « FR »), en haut à droite, visible sur mobile sans ouvrir le menu et repris dans le menu ouvert.
- Le switch garde la section en cours, contact compris. Fondu léger, absent si `prefers-reduced-motion: reduce`.
- `lang`, titre, description, Open Graph, image de partage, canonical, `hreflang` et sitemap propres à chaque langue.
- Un texte anglais manquant fait échouer le build (TypeScript).

## Non-objectifs
Troisième langue, détection ou redirection automatique, mémorisation du choix, ancres traduites.

## Anti-objectifs
- Aucun changement des textes ni des liens français (`/`, `/#travaux`).
- Aucun débordement horizontal à partir de 320 px.
- Aucune nouvelle dépendance.

## Approches envisagées
1. **Une page par langue** : choisi. Standard, bon pour le partage et le SEO, s'appuie sur le prérendu existant.
2. Switch sur place, même adresse : pas de lien anglais à partager, SEO français seulement.
3. Librairie i18n : dépendance inutile pour une page et deux langues.

## Décisions
- Style de switch A, choisi sur maquette, plutôt que « FR EN », qui déborde à 320 px.
- Ancres identiques dans les deux langues.
- `hreflang="x-default"` pointe vers `/`.
- En-tête resserré pour loger le switch : liens plus proches sous 900 px, logo et bouton « Menu » plus compacts sous 360 px.
- Nom accessible du switch : « EN – English version » / « FR – Version française ».
- Sans JavaScript, le switch fonctionne mais mène en haut de page.
- Défilement doux activé au premier clic : une page ouverte sur une ancre s'y place d'emblée, sans défiler depuis le haut.
- Textes anglais : anglais américain naturel, relu par Kévin avant mise en ligne. `src/data/content.en.ts` fait foi ; le plan contient la première version.

## Laissé au builder
Nommage interne et réglages fins d'espacement.
