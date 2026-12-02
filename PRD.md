# PRD & Journal de Vérification — litha-coffee-loading (v2.1.0)

## 1. Objectif Produit & Cadre Nuit de l'Info 2026
Concevoir et publier sur **npm** le composant `litha-coffee-loading` pour le défi **Litha Coffee Loading – Faites couler le café, pas les performances !** (partenaire : **Litha Espresso Chartres**, Hub Lycée Fulbert, 20ᵉ édition de La Nuit de l'Info).

## 2. Synthèse des correctifs v2.0.0 → v2.1.0 (P0 / P1 / P2 / P3)

### P0 — Bloquants critiques résolus
- [x] **Architecture `src/` & build minifié** : découpage modulaire (`styles.js`, `svg.js`, `audio.js`, `loader.js`, `preview.js`, `index.js`, `element.js`) + `scripts/build.mjs` (`esbuild`, pré-minifié `13.79 Ko gzip` / `12.40 Ko brotli`, RGESN 6.3).
- [x] **Correction `sideEffects` & Tree Shaking** : point d'entrée pur `.` sans auto-enregistrement + entrée dédiée `./element` déclarée dans `"sideEffects": ["./dist/element.js"]`.
- [x] **Correction cycle de vie `<litha-coffee-loader>`** : `_sync(changedAttr)` met à jour `setProgress()` sans fermer/rouvrir `<dialog>`, synchronise l'attribut `open` à la fermeture, et expose les propriétés JS `open`, `progress`, `theme`, `beverage`.
- [x] **Suppression de la zone morte liquide (`0–12.96 %`)** : `--fill-travel: 48.5px`, espresso relevé à `y = 186`, mode indéterminé `35px–39px`.
- [x] **Contraste cappuccino & dégagement vapeur** : cartouche `.cappuccino-mark-bg` (`8.83:1` sur `#FFF9F0`), abaissement du marquage `+3.5px`, déplacement de `Made with respect` dans l'en-tête, et sommets de vapeur confinés à `y >= 143.75` sous les buses (`y = 140`).

### P1 — Ingénierie, Performance, Accessibilité & Tests
- [x] **Support `AbortSignal` & callbacks** : `track(op, { initialPercent, signal })` avec `AbortController` interne, nettoyage en `finally`, `onComplete` et `onDismiss`.
- [x] **Garde SSR & `setTheme('auto')`** : adaptateur no-op sûr sans `document`, liaison dynamique `matchMedia` via `syncThemeListener()`.
- [x] **Nettoyage GPU / mémoire / audio** : `0` `will-change`, `0` `background-position`, `0` `backdrop-filter`, `<radialGradient>` sur les LEDs, `cachedNoiseBuffer` par `sampleRate`, `stopTimer` suivi, pause sur `visibilitychange`, `adoptedStyleSheets` partagé et clonage `<template>`.
- [x] **Accessibilité WCAG 2.2 & mobile `375px`** : `autofocus` sur `.dismiss-btn`, `aria-describedby` vers `#uid-status`, `getDeepActiveElement()` Shadow DOM, `min-height: 42px` sur `.label` + `min-height: 66px` sur `.footer-slot`, vapeur statique `opacity: 0.85` en `reduced-motion`.
- [x] **Suite de tests complète** : 8 cas unitaires (`test/litha.test.js`), E2E + `@axe-core/playwright` (`test/browser.spec.js`), vérification Tree Shaking (`test/treeshake-check.mjs`).

### P2 & P3 — Finition, Transparence & Déploiement
- [x] **Équilibre visuel & Serve Moment** : `aspect-ratio: 320 / 264`, centrage unifié `cx = 160`, indicateur émeraude sur l'écran tactile à `100 %`, `.dock` animé via `data-open` + `inert` + `role="region"`, fondu `180 ms` sur les messages RSE sourcés ADEME / Think+.
- [x] **Déploiement Vercel zéro 404** : `vercel.json` + génération automatisée de `index.html`, `defis/index.html` et `demo/standalone.html`, plus `CHANGELOG.md` et types `.d.ts` complets.

## 3. Séparation Vérifications Statiques vs Mesures Navigateur
- **Statique (vérifié dans le dépôt)** : `0` dépendance runtime, poids pré-minifié `13.79 Ko gzip` / `12.40 Ko brotli`, `0` `will-change`/`backdrop-filter`/`background-position`, ratios WCAG 2.2 calculés, géométrie SVG vérifiée mathématiquement.
- **Navigateur réel (à exécuter avant soumission)** : `npm run build && npm test && npm run test:treeshake && npm run test:e2e`, plus contrôle manuel DevTools (*Paint flashing*, *Frame Rendering Stats*, *Lighthouse Timespan*, `LoAF`).

## 4. Porte de conformité officielle — 3 décembre 2026 à 16h39 (`Éléments attendus`)
Les rubriques *Éléments attendus* et *Lot* de la page officielle du défi s'ouvrent au lancement de la nuit :
1. Inscrire l'équipe au défi dès 16h39 et extraire chaque exigence officielle (`REQ-01…N`).
2. Vérifier la correspondance avec `v2.1.0` et traiter tout écart en priorité absolue (`P0-Official`).
3. Installer le paquet publié (`npm install litha-coffee-loading`) dans l'application du sujet national et exposer `/defis`.
