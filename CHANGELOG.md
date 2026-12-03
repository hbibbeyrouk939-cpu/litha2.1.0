# Changelog

Toutes les modifications notables de `litha-coffee-loading` sont documentées dans ce fichier.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le gestionnaire de versions [Semantic Versioning](https://semver.org/).

## [2.1.1] — 2026-12-02

### Corrigé (P0 — Fiabilité runtime, SSR & suite de tests)
- **Cycle de vie `AbortSignal`, `hide()` & `destroy()` (`src/loader.js`, `src/audio.js`)** : exécution synchrone de l'opération dans `runAbortable`, course `Promise.race` sur le contrôleur interne `c.signal`, garde `opPromise.catch(() => {})` contre `unhandledRejection`, suppression des écouteurs dans `finally` et ajout de `unrefTimer()` sur tous les temporisateurs (`openT`, `closeT`, `ecoT`, `ecoSwapT`, `stopTimer`) afin d'éviter tout blocage de la boucle d'événements Node.js.
- **Isolation SSR & séparation Playwright** : extraction du test SSR pur dans `test/ssr.test.js`, confinement du shim DOM dans `beforeEach`/`afterEach` (`test/litha.test.js`), déplacement des tests E2E vers `e2e/browser.spec.js`, et scripts explicites dans `package.json` (`test`, `test:ssr`, `test:unit`, `validate:pkg`).
- **Web Component `element.track()` (`src/index.js`)** : synchronisation de l'attribut `open` et des événements `litha-open`, `litha-progress`, `litha-ready` et `litha-close` lors de l'utilisation de `element.track()`.

### Amélioré (P1 — Performance GPU, exactitude RSE & synchronisation)
- **Suppression de `feGaussianBlur` sur la vapeur animée (`src/svg.js`)** : suppression du filtre SVG animé au profit de tracés adoucis par `stroke-opacity` pur, avec vérification statique dans `test/treeshake-check.mjs`.
- **Exactitude des données Litha Espresso** : alignement sur les données officielles de `litha-espresso.fr` (`−70 % de CO₂` via torréfaction aux granulés de bois, recettes co-créées avec **Vincent Ballot · MOF Torréfacteur**, importation en voilier-cargo de Colombie, éco-conception **Think+**).
- **Synchronisation automatique du build & métadonnées** : `scripts/build.mjs` synchronise désormais les tailles exactes (`brut`, `gzip`, `brotli`) dans `README.md` et `demo/index.html`, et tous les liens pointent vers `litha2.1.0` et `https://litha210-yz6z.vercel.app/`.

## [2.1.0] — 2026-12-02

### Corrigé (P0 & P1 — Fiabilité, géométrie SVG & Tree Shaking)
- **Tree Shaking & point d'entrée `./element`** : séparation stricte entre l'entrée pure `litha-coffee-loading` (sans effet de bord) et `litha-coffee-loading/element` (`"sideEffects": ["./dist/element.js"]`) afin que Vite, Rollup et Webpack ne suppriment plus l'enregistrement de `<litha-coffee-loader>` en build de production.
- **Cycle de vie `<litha-coffee-loader>`** : suivi interne de `_isOpen` et `_completed` dans `_sync(changedAttr)` pour appeler `setProgress()` lors des mises à jour de `progress` sans fermer ni rouvrir `<dialog>`, avec synchronisation bidirectionnelle de la fermeture (`Esc` / bouton) et accesseurs JS (`open`, `progress`, `theme`, `beverage`).
- **Suppression de la zone morte liquide (`0 %–12,96 %`)** : calibrage mathématique de `--fill-travel` à `48.5px` (du fond interne `y = 230` à la crête crema `y = 181.5`), élévation de l'espresso à `y = 186` et recalibrage du mode goutte-à-goutte (`35px–39px`) pour un remplissage visible dès `1–2 %`.
- **Contraste du marquage blanc sur cappuccino** : ajout d'un cartouche translucide sombre dynamique (`.cappuccino-mark-bg`, `#132219` à `0.80`) portant le contraste au-delà de `8.8:1` sur la mousse claire `#FFF9F0` (contre `1.05:1` en `v2.0.0`), abaissement du marquage de `+3.5px` et déplacement de `Made with respect` dans l'en-tête typographique lisible.
- **Dégagement vapeur sous buses** : abaissement des sommets `.wisp-*` (`y >= 143.75` à l'apogée, soit `>= 3.75 px` sous les buses chromées à `y = 140`).
- **Mode thème `'auto'` dynamique** : extraction de `syncThemeListener()` pour attacher/détacher `matchMedia('(prefers-color-scheme: dark)')` lors d'un appel à `setTheme('auto')`.

### Amélioré (Performance, Accessibilité WCAG 2.2 & DX)
- **Pipeline de build minifié (`scripts/build.mjs`)** : découpage modulaire sous `src/`, build minifié `esbuild` avec sourcemaps sous le budget `< 15 Ko gzip` (`~13.03 Ko gzip` après minification `esbuild`, illustration SVG complète + CSS + Web Audio inclus), et génération automatique de `demo/standalone.html`, `index.html` et `defis/index.html`.
- **Sobriété GPU & mémoire** : suppression des 11 règles `will-change` permanentes, remplacement du `feGaussianBlur` animé sur `.led-glow` par un `<radialGradient>` vectoriel, suppression de `backdrop-filter: blur(4px)`, mise en cache unique de `cachedNoiseBuffer` par `sampleRate`, suivi de `stopTimer`, pause automatique sur `visibilitychange`, partage de `CSSStyleSheet` via `adoptedStyleSheets` et clonage `<template>`.
- **Support `AbortSignal` & sécurité SSR** : `track(operation, { initialPercent, signal })` avec nettoyage garanti dans `finally`, callbacks `onComplete` / `onDismiss`, et garde SSR sans `document` pour Node/Next.js/Nuxt.
- **Accessibilité WCAG 2.2 & mobile `375px`** : restauration d'`autofocus` sur `.dismiss-btn`, liaison `aria-describedby` vers `.label` (`min-height: 42px`, zéro rebond vertical), traversée `getDeepActiveElement()` pour restaurer le focus dans un Shadow DOM hôte, `.dock` animé via `data-open` + `inert` + `role="region"`, vapeur statique `opacity: 0.85` sous `prefers-reduced-motion`, et cross-fade `180 ms` sur les messages RSE.

## [2.0.0] — 2026-12-01

### Ajouté
- Refonte complète en **Inline SVG** fidèle à l'identité **Litha Espresso Chartres** (machine professionnelle bicolore blanc/noir, trémie à grains, halo LED vert menthe, double buse chromée, verre conique double paroi).
- Deux palettes vérifiées **WCAG 2.2 AA/AAA** (`light` `#FAF8F2`/`#0B663A` et `dark` `#101C16`/`#4ADE80`) en remplacement de l'ancienne palette terracotta.
- Élimination de la déformation `scaleY` via `<clipPath>` + `translate3d`, suppression des animations `background-position`, et réserve de pied `.footer-slot` (suppression du saut vertical `+47.2 px`).
- Support de 3 boissons (`espresso`, `lungo`, `cappuccino`), messages RSE, synthèse audio optionnelle `Web Audio API`, et Web Component `<litha-coffee-loader>`.
- Comptoir interactif `ReadableStream` et Hub de preuve Jury `/defis`.

## [1.1.0] — 2026-11-30

### Initial
- Noyau JavaScript zéro dépendance (`createLithaLoader`, `createCoffeePreview`), encapsulation Shadow DOM, `<dialog>` natif, gestion de tickets `generation`, mode adaptatif `presentation: 'adaptive'`, et support CSP `nonce`.
