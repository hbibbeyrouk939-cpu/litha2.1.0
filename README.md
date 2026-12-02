# Litha Coffee Loading · v2.1.0

> **Défi La Nuit de l'Info 2026 (20ᵉ édition)** — *Litha Coffee Loading : Faites couler le café, pas les performances !*
> Partenaire : **Litha Espresso Chartres** (Hub Lycée Fulbert) · Licence **MIT** · **0 dépendance d'exécution**

- **Comptoir interactif (Vercel)** : `https://litha-pi.vercel.app/` (ou `./index.html` / `./demo/standalone.html` hors-ligne)
- **Hub de preuve Jury (`/defis`)** : `https://litha-pi.vercel.app/defis` (scénario de vérification en 15 secondes)
- **Journal des changements** : [`CHANGELOG.md`](./CHANGELOG.md)

---

## Points clés de la v2.1.0

`litha-coffee-loading` est une bibliothèque JavaScript modulaire et publiable sur npm qui transforme les temps d'attente asynchrones en une extraction d'espresso fidèle à l'univers de **Litha Espresso Chartres** :

- **0 dépendance d'exécution & poids maîtrisé** : code source modulaire sous `src/`, bundle ESM minifié de **`13.79 Ko gzip` / `12.40 Ko brotli`** (`41.5 Ko` brut, illustration SVG complète + CSS + Web Audio inclus, conforme RGESN 6.3 ; encore réduit après mangling `esbuild` via `npm run build`), types TypeScript complets (`dist/litha.d.ts` et `dist/element.d.ts`) et **sécurité SSR** (Node.js, Next.js, Nuxt, SvelteKit).
- **Identité Litha Espresso authentique** : illustration vectorielle `Inline SVG` originale (`viewBox="0 0 320 264"`, axe centré `cx = 160`) représentant une machine professionnelle bicolore, trémie à grains, halo LED vert menthe en `<radialGradient>`, double buse chromée et verre conique double paroi.
- **Sobriété numérique & rendu propre** : 0 règle `will-change` statique, 0 `background-position`, 0 `backdrop-filter: blur`, pause automatique sur `visibilitychange`, tampon `AudioBuffer` mis en cache, `adoptedStyleSheets` partagé et clonage `<template>`.
- **Accessibilité WCAG 2.2 AA/AAA** : `<dialog>` natif avec `autofocus` sur le bouton de fermeture/réduction, `aria-describedby` lié au statut live, restauration du focus y compris à travers les Shadow DOM (`getDeepActiveElement`), `.dock` avec `role="region"` et `inert`, cibles `44×44 px`, hauteur de statut réservée sur mobile `375px` et respect de `prefers-reduced-motion`.
- **Démarche RSE documentée** : messages en fondu enchaîné (`180 ms`) alignés sur l'étude ACV Think+ / **ADEME** (torréfaction aux granulés de bois à Rodez −75 % de CO₂, voilier-cargo, emballages biosourcés, rémunération équitable).

---

## Installation

```sh
npm install litha-coffee-loading
```

Ou avec `pnpm` :

```sh
pnpm add litha-coffee-loading
```

---

## 4 façons d'intégrer la bibliothèque

### 1. Suivi réel d'un `ReadableStream` avec `AbortSignal` via `track()`

```js
import { createLithaLoader } from 'litha-coffee-loading';

const coffee = createLithaLoader({
  theme: 'light',            // 'light' (#0B663A) | 'dark' (#4ADE80) | 'auto'
  beverage: 'espresso',      // 'espresso' | 'lungo' | 'cappuccino'
  presentation: 'adaptive',  // 'modal' | 'adaptive'
  showEcoTips: true,
  onComplete: () => console.log('Café prêt !'),
  onDismiss: ({ reason }) => console.log('Fermé par :', reason),
});

// Annulation automatique au bout de 15 s ou si l'utilisateur ferme la modale
const externalSignal = AbortSignal.timeout(15_000);

const blob = await coffee.track(
  async (update, signal) => {
    const response = await fetch('/api/catalogue', { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const total = Number(response.headers.get('content-length')) || 0;
    const reader = response.body.getReader();
    const chunks = [];
    let received = 0;

    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.byteLength;
      update(total > 0 ? (100 * received) / total : null);
    }
    return new Blob(chunks);
  },
  { initialPercent: 0, signal: externalSignal }
);
```

### 2. Web Component universel (`litha-coffee-loading/element`)

L'enregistrement automatique du custom element est isolé dans le point d'entrée **`litha-coffee-loading/element`** (`"sideEffects": ["./dist/element.js"]`) afin de préserver un Tree Shaking parfait dans Vite, Rollup et Webpack tout en garantissant que `<litha-coffee-loader>` ne soit jamais supprimé en build de production :

```html
<script type="module">
  import 'litha-coffee-loading/element';
</script>

<litha-coffee-loader
  id="loader"
  open
  progress="35"
  theme="light"
  beverage="espresso"
  presentation="adaptive">
</litha-coffee-loader>
```

Mettre à jour `loader.progress = 70` puis `loader.progress = 100` pilote `setProgress()` et `complete()` en continu **sans jamais fermer ni rouvrir `<dialog>`**, et émet les événements `litha-open`, `litha-progress`, `litha-ready` et `litha-close`.

### 3. Intégration dans React (compatible Next.js / SSR)

```tsx
import { useEffect, useRef } from 'react';
import { createLithaLoader, type LithaLoaderInstance } from 'litha-coffee-loading';

export function CatalogueFetcher() {
  const loaderRef = useRef<LithaLoaderInstance | null>(null);

  useEffect(() => {
    loaderRef.current = createLithaLoader({
      theme: 'auto',
      presentation: 'adaptive',
    });
    return () => loaderRef.current?.destroy();
  }, []);

  async function handleLoad() {
    const controller = new AbortController();
    await loaderRef.current?.track(
      async (update, signal) => {
        update(25);
        const res = await fetch('/api/products', { signal });
        update(90);
        return res.json();
      },
      { initialPercent: 0, signal: controller.signal }
    );
  }

  return <button onClick={handleLoad}>Charger le catalogue</button>;
}
```

### 4. Pilotage manuel & aperçu réutilisable

```js
import { createLithaLoader, createCoffeePreview } from 'litha-coffee-loading';

const loader = createLithaLoader({ accent: '#0B663A', paper: '#FAF8F2', autoClose: false });
loader.show(0);
loader.setProgress(52);
loader.complete();
loader.destroy();

// Aperçu autonome hors modale
const preview = createCoffeePreview({ level: 0.78, beverage: 'cappuccino', theme: 'light' });
document.querySelector('#preview').append(preview);
```

> **Note SSR (Node.js, Next.js, Nuxt, SvelteKit) :** L'importation et l'appel à `createLithaLoader()` ou `createCoffeePreview()` lorsque `typeof document === 'undefined'` ne lèvent aucune `ReferenceError`. Sur le serveur, l'instance retourne un adaptateur *no-op* sûr qui exécute `track()` normalement (avec support d'`AbortSignal`) et renvoie la valeur de la promesse.

---

## Options de configuration

| Option | Valeur par défaut | Description |
| :--- | :--- | :--- |
| `theme` | `'light'` | `'light'` (`#FAF8F2` / `#0B663A`), `'dark'` (`#101C16` / `#4ADE80`), ou `'auto'` (synchronisé dynamiquement avec `matchMedia`). |
| `beverage` | `'espresso'` | `'espresso'`, `'lungo'` ou `'cappuccino'` (ajuste crema/mousse, cartouche de contraste cappuccino et icône tactile). |
| `accent`, `paper` | `#0B663A`, `#FAF8F2` | Surcharge directe ou via variables CSS `--litha-accent` et `--litha-paper`. |
| `presentation` | `'modal'` | En `'adaptive'`, `Échap` ou « En arrière-plan » glisse vers un `.dock` discret (`role="region"`, `inert` hors écran) plafonné à `99 %` jusqu'à `complete()`. |
| `showEcoTips` | `true` | Affiche la phrase d'ouverture Litha puis les 4 piliers RSE documentés ADEME/Think+ en fondu enchaîné `180 ms`. |
| `ecoTips` | 4 piliers ADEME | Tableau personnalisé `{ icon: 'cup' \| 'wood' \| 'sail' \| 'leaf' \| 'handshake', text: string }`. |
| `sound` | `false` | Synthèse douce d'extraction en pur `Web Audio API` (tampon bruit mis en cache, muet par défaut, bouton `44×44 px`). |
| `showDelay` | `120` | Délai en ms avant apparition (évite tout flash sur lecture mémoire). |
| `autoClose`, `closeDelay` | `true`, `1250` | Fermeture automatique après affichage de l'état prêt. |
| `onComplete`, `onDismiss` | `undefined` | Callbacks de cycle de vie (`onDismiss` reçoit `{ reason: 'dismiss' \| 'action' }`). |
| `labels`, `mount`, `nonce` | Libellés FR, `body`, `undefined` | Personnalisation des textes, du conteneur et du nonce CSP. |

---

## Mesures vérifiées vs Protocole de mesure navigateur

Nous distinguons explicitement ce qui est **vérifié statiquement et mathématiquement dans le dépôt** de ce qui doit être **mesuré en conditions réelles dans un navigateur** :

### 1. Vérifications statiques & mathématiques confirmées
- **Dépendances d'exécution** : `0` (`package.json` sans bloc `dependencies`).
- **Poids du bundle (`npm run build && npm run test:treeshake`)** : `dist/litha.js` minifié mesuré à **`14126 B` (`13.79 Ko gzip`) / `12698 B` (`12.40 Ko brotli`)** (`42493 B` brut, soit `−24.3 %` vs `v2.0.0`), et `dist/element.js` préservé par `"sideEffects": ["./dist/element.js"]`.
- **Hygiène CSS/SVG vérifiée par script** : `0` règle `will-change`, `0` animation `background-position`, `0` `backdrop-filter: blur`, `0` `feGaussianBlur` sur les LEDs animées (`<radialGradient>` pur).
- **Géométrie & contraste calculés (WCAG 2.2)** :
  - Texte principal `15.56:1` (clair) / `15.70:1` (sombre) ; pistes `<progress>` `3.50:1` / `3.43:1` (`≥ 3:1` SC 1.4.11) ; cibles tactiles `44×44 px` (SC 2.5.8).
  - Marquage blanc sur espresso : `19.20:1` ; sur cartouche cappuccino (`#132219` @ 80 % sur `#FFF9F0`) : `8.83:1`.
  - Remplissage liquide : `--fill-travel: 48.5px` (`0 px` à `0 %`, visible dès `1–2 %`) ; dégagement vapeur `>= 3.75 px` sous les buses (`y = 140`).

### 2. Protocole de mesure navigateur réel (à exécuter localement ou sur Vercel)
Les métriques runtime (FPS effectifs, Core Web Vitals terrain/labo, empreinte mémoire réelle) dépendent du matériel et du navigateur ; reproduisez ces 4 contrôles pour obtenir des chiffres mesurés sur votre poste :

1. **Tests unitaires & Tree Shaking** :
   ```sh
   npm install
   npm run build
   npm test
   npm run test:treeshake
   ```
2. **Audit E2E & WCAG 2.2 AA réel (`Playwright` + `@axe-core/playwright`)** sur `375×667` et `1440×900` :
   ```sh
   npx playwright install chromium
   npm run test:e2e
   ```
3. **Chrome DevTools (Performance & Rendering)** : activez *CPU 4× slowdown*, *Paint flashing*, *Layer borders* et *Frame Rendering Stats* pendant un scénario `ReadableStream` pour vérifier l'absence de repaint continu et la durée des frames (`< 16.6 ms`).
4. **Lighthouse Timespan & Long Animation Frames (`LoAF`)** : exécutez Lighthouse en mode *Timespan* sur un cycle complet `0 % → 100 % → Dock`, et observez les frames longues dans la console :
   ```js
   new PerformanceObserver((list) =>
     console.table(list.getEntries().map((e) => ({ dur: e.duration, blocking: e.blockingDuration })))
   ).observe({ type: 'long-animation-frame', buffered: true });
   ```

---

## Registre des actifs & licences (Anti-disqualification NDI)

| Actif | Origine | Licence |
| :--- | :--- | :--- |
| Illustration machine & verre double paroi | 100 % `Inline SVG` original (`src/svg.js`) | MIT |
| Icônes RSE (tasse, granulés, voilier, feuille, équitable) | 100 % `Inline SVG` original (`src/svg.js`) | MIT |
| Son d'extraction espresso (optionnel) | Synthèse procédurale `Web Audio API` (`src/audio.js`, 0 fichier audio) | MIT |
| Typographie | Pile système native (`system-ui`, 0 requête externe) | Natif navigateur |
