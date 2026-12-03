# Changelog

Toutes les modifications notables de `litha-coffee-loading` sont documentées dans ce fichier.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le gestionnaire de versions [Semantic Versioning](https://semver.org/).

## [2.2.0] — 2026-12-03

### Ajouté (Conformité 17 / 17 `Elements attendus` & Direction Artistique)
- **Messages humoristiques & `messageMode` (`src/svg.js`, `src/loader.js`, `src/index.js`, `dist/litha.d.ts`)** : ajout de `DEFAULT_FUN_TIPS` et de l'option `messageMode: 'mixed' | 'rse' | 'fun'` (et attribut `message-mode` sur `<litha-coffee-loader>`) avec test unitaire dédié (`12/12`).
- **Direction artistique & physique d'extraction (`src/svg.js`, `src/styles.js`)** : façade **Dark Inox** 7 stops, chanfreins `1px`, réfraction verre double paroi + ménisque, rubans de vapeur en soie (`0 feGaussianBlur`), jets *Queue de Souris* + ondes d'impact, tremblement de mouture (`0–15 %`), dôme de mousse cappuccino, ondes déphasées (`2.3s` / `3.1s`) et chorégraphie de service à `100 %` (*Specular Glint* + *Cup Settle*).
- **Audio procédural physique (`src/audio.js`, `src/loader.js`)** : oscillateur pompe `triangle` + `lowpass` (*Missing Fundamental*), modulation de cavité `setProgress()` (`1050 → 2050 Hz`), et carillon céramique `D5 (588 Hz) → G5 (784 Hz)` à `100 %` (muet par défaut).
- **Comptoir Chartres & intégration multi-frameworks (`demo/index.html`, `README.md`)** : halo *Chartres en Lumières* et bordures `1px` Linear, personnalisation en direct des couleurs/messages/humour dans `#dev-drawer`, onglets d'intégration **Vanilla JS / Web Component / React / Vue.js 3 / Angular**, et matrice de conformité `17 / 17` dans `/defis`.

## [2.1.1] — 2026-12-02

### Corrigé (P0 — Fiabilité runtime, SSR & suite de tests)
- **Cycle de vie `AbortSignal`, `hide()` & `destroy()` (`src/loader.js`, `src/audio.js`)** : exécution synchrone de l'opération dans `runAbortable`, course `Promise.race` sur `c.signal`, garde `opPromise.catch(() => {})`, nettoyage `finally` et `unrefTimer()` sur tous les temporisateurs.
- **Isolation SSR, séparation Playwright & stabilité verticale** : `test/ssr.test.js` isolé, `e2e/browser.spec.js` avec serveur Node multi-OS (`scripts/serve.mjs`), verrouillage `h2` (`0 px` décalage de hauteur), et synchronisation `element.track()`.

## [2.1.0] — 2026-12-02

### Corrigé & Amélioré
- Séparation Tree Shaking `.` / `./element`, suppression de la zone morte liquide (`0–12,96 %`), cartouche contraste cappuccino (`8.83:1`), `AbortSignal`, garde SSR et déploiement Vercel sans 404.

## [2.0.0] — 2026-12-01

### Ajouté
- Refonte complète en Inline SVG Litha Espresso Chartres, palettes WCAG 2.2 AA/AAA, 3 boissons, Web Audio optionnel, Web Component et Hub `/defis`.
