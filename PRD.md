# PRD & Journal de Vérification — litha-coffee-loading (v2.1.1)

## 1. Objectif Produit & Cadre Nuit de l'Info 2026
Concevoir et préparer pour **npm** le composant `litha-coffee-loading` pour le défi **Litha Coffee Loading – Faites couler le café, pas les performances !** (partenaire : **Litha Espresso Chartres**, Hub Lycée Fulbert, 20ᵉ édition de La Nuit de l'Info).

- **Dépôt GitHub** : https://github.com/hbibbeyrouk939-cpu/litha2.1.0
- **Démo & Hub Jury** : https://litha210-yz6z.vercel.app/ · https://litha210-yz6z.vercel.app/defis

## 2. Synthèse des correctifs v2.0.0 → v2.1.1 (P0 / P1 / P2)

### P0 — Bloquants critiques résolus
- [x] **Cycle de vie `AbortSignal`, `hide()` et `destroy()` (`v2.1.1`)** : exécution synchrone de `op(onUp, c.signal)` dans `runAbortable`, course `Promise.race` sur le signal interne `c.signal`, garde `opPromise.catch(() => {})` contre `unhandledRejection`, nettoyage `finally` et `unrefTimer()` sur les 5 temporisateurs (`src/loader.js`, `src/audio.js`).
- [x] **Isolation SSR & séparation Playwright (`v2.1.1`)** : test SSR isolé dans `test/ssr.test.js`, shim DOM confiné dans `beforeEach`/`afterEach` (`test/litha.test.js`), migration E2E vers `e2e/browser.spec.js`, et scripts explicites `test`, `test:ssr`, `test:unit`, `validate:pkg`.
- [x] **Tree Shaking & point d'entrée `./element`** : séparation stricte entre `.` (pur) et `./element` (`"sideEffects": ["./dist/element.js"]`).
- [x] **Cycle de vie `<litha-coffee-loader>`** : `_sync(changedAttr)` et `element.track()` synchronisent `open`, `progress` et les événements `litha-open` / `litha-progress` / `litha-ready` / `litha-close` sans fermer/rouvrir `<dialog>`.

### P1 — Performance GPU, Exactitude RSE & Synchronisation
- [x] **Zéro filtre SVG animé (`v2.1.1`)** : suppression de `<filter><feGaussianBlur/></filter>` sur `.steam-group` (vapeur adoucie par `stroke-opacity` pur, vérifié dans `test/treeshake-check.mjs`).
- [x] **Exactitude des données Litha Espresso (`v2.1.1`)** : alignement sur les sources officielles `litha-espresso.fr` (`−70 % de CO₂` via torréfaction aux granulés de bois, recettes co-créées avec **Vincent Ballot · MOF Torréfacteur**, voilier-cargo de Colombie, démarche éco-conception **Think+**).
- [x] **Synchronisation automatique des métriques de build (`v2.1.1`)** : `scripts/build.mjs` met à jour `README.md`, `demo/index.html`, `index.html`, `defis/index.html` et `demo/standalone.html` à chaque `npm run build`.
- [x] **Accessibilité WCAG 2.2 AA/AAA** : `<dialog>` natif, `autofocus` sur `.dismiss-btn`, `aria-describedby`, `getDeepActiveElement()`, `.dock` (`role="region"`, `inert`), cibles `44×44 px`, `prefers-reduced-motion`, et test `visibilitychange`.

## 3. Séparation Vérifications Statiques vs Mesures Navigateur
- **Statique & unitaire** : `0` dépendance runtime, `0` `will-change`/`backdrop-filter`/`background-position`/`feGaussianBlur`, 10/10 tests Node (`test/ssr.test.js` + `test/litha.test.js`) en `< 1 s`, et `npm run validate:pkg` (`npm pack --dry-run` + `publint` + `attw`).
- **Navigateur réel** : `npm run test:e2e` (Playwright + `@axe-core/playwright` sur `375×667` et `1440×900`) et mesure manuelle Chrome DevTools (*Performance*, *Paint flashing*, *Lighthouse Timespan*, `LoAF`).

## 4. Porte de conformité officielle — 3 décembre 2026 à 16h39 (`Éléments attendus`)
1. Inscrire l'équipe au défi dès 16h39 et extraire chaque exigence officielle (`REQ-01…N`).
2. Vérifier la conformité de `v2.1.1` et appliquer tout ajustement `P0-Official` avant d'exécuter `npm publish --access public`.
3. Installer le paquet publié (`npm install litha-coffee-loading`) dans l'application du sujet national et exposer `/defis`.
