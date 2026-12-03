# Litha Coffee Loading · v2.1.1

> **Défi La Nuit de l'Info 2026 (20ᵉ édition)** — *Litha Coffee Loading : Faites couler le café, pas les performances !*
> Partenaire : **Litha Espresso Chartres** (Hub Lycée Fulbert) · Licence **MIT** · **0 dépendance d'exécution**

- **Démo interactive & Comptoir (Vercel)** : https://litha210-yz6z.vercel.app/ (ou `./index.html` / `./demo/standalone.html` hors-ligne)
- **Hub de preuve Jury (`/defis`)** : https://litha210-yz6z.vercel.app/defis (scénario de vérification en 15 secondes)
- **Dépôt GitHub** : https://github.com/hbibbeyrouk939-cpu/litha2.1.0
- **Journal des changements** : [`CHANGELOG.md`](./CHANGELOG.md)

## Poids vérifié du build (synchronisé automatiquement par `npm run build`)

- `dist/litha.js` : **43 630 B brut** (**14.48 Ko gzip** · **12.80 Ko brotli**)
- `dist/element.js` : **179 B brut** (**0.14 Ko gzip**)

> **Statut de publication npm :** le paquet `litha-coffee-loading@2.1.1` est entièrement empaqueté et validé localement (`npm run validate:pkg`), prêt pour `npm publish --access public` dès l'ouverture des *Éléments attendus* le jeudi 3 décembre 2026 à 16h39.

## Points clés de la v2.1.1

`litha-coffee-loading` est une bibliothèque JavaScript modulaire et publiable sur npm qui transforme les temps d'attente asynchrones en une extraction d'espresso fidèle à l'univers de **Litha Espresso Chartres** :

- **0 dépendance d'exécution & poids maîtrisé** : code source modulaire sous `src/`, bundle ESM minifié (illustration SVG complète + CSS + Web Audio inclus), types TypeScript complets (`dist/litha.d.ts` et `dist/element.d.ts`) et **sécurité SSR** vérifiée dans un processus Node isolé (`test/ssr.test.js`).
- **Identité Litha Espresso authentique** : illustration vectorielle `Inline SVG` originale (`viewBox="0 0 320 264"`, axe centré `cx = 160`) représentant une machine professionnelle bicolore, trémie à grains, halo LED vert menthe en `<radialGradient>`, double buse chromée et verre conique double paroi.
- **Sobriété numérique & rendu GPU pur** : `0` règle `will-change` statique, `0` `background-position`, `0` `backdrop-filter`, **`0` filtre `feGaussianBlur`**, pause automatique sur `visibilitychange`, tampon `AudioBuffer` mis en cache, `adoptedStyleSheets` partagé et clonage `<template>`.
- **Accessibilité WCAG 2.2 AA/AAA** : `<dialog>` natif avec `autofocus` sur le bouton de fermeture/réduction, `aria-describedby` lié au statut live, restauration du focus y compris à travers les Shadow DOM (`getDeepActiveElement`), `.dock` avec `role="region"` et `inert`, cibles `44×44 px`, hauteur de statut réservée sur mobile `375px` et respect de `prefers-reduced-motion`.
- **Démarche RSE fidèle aux sources officielles Litha Espresso** : torréfaction aux granulés de bois en France (`−70 % de CO₂`), cafés verts de Colombie importés en voilier-cargo bas-carbone, recettes co-créées avec **Vincent Ballot** (Meilleur Ouvrier de France Torréfacteur), emballages biosourcés et démarche éco-conception **Think+**.

## Installation

*(Disponible via npm dès la publication officielle à 16h39 le 3 décembre 2026 ; testable localement dès maintenant via `npm pack`)* :

```sh
npm install litha-coffee-loading
```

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

L'enregistrement automatique du custom element est isolé dans **`litha-coffee-loading/element`** (`"sideEffects": ["./dist/element.js"]`) pour préserver un Tree Shaking parfait dans Vite, Rollup et Webpack :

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

Mettre à jour `loader.progress` ou appeler `loader.track(...)` pilote l'extraction sans fermer/rouvrir `<dialog>`, et émet les événements `litha-open`, `litha-progress`, `litha-ready` et `litha-close`.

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

const preview = createCoffeePreview({ level: 0.78, beverage: 'cappuccino', theme: 'light' });
document.querySelector('#preview').append(preview);
```

## Options de configuration

| Option | Valeur par défaut | Description |
| :--- | :--- | :--- |
| `theme` | `'light'` | `'light'` (`#FAF8F2` / `#0B663A`), `'dark'` (`#101C16` / `#4ADE80`), ou `'auto'` (synchronisé dynamiquement avec `matchMedia`). |
| `beverage` | `'espresso'` | `'espresso'`, `'lungo'` ou `'cappuccino'`. |
| `accent`, `paper` | `#0B663A`, `#FAF8F2` | Surcharge directe ou via `--litha-accent` et `--litha-paper`. |
| `presentation` | `'modal'` | En `'adaptive'`, `Échap` ou « En arrière-plan » glisse vers un `.dock` discret (`role="region"`, `inert` hors écran) plafonné à `99 %` jusqu'à `complete()`. |
| `showEcoTips` | `true` | Affiche la phrase d'ouverture Litha puis les 5 engagements officiels Litha Espresso en fondu enchaîné `180 ms`. |
| `ecoTips` | 5 engagements Litha | Tableau personnalisé `{ icon: 'cup' \| 'wood' \| 'sail' \| 'leaf' \| 'handshake', text: string }`. |
| `sound` | `false` | Synthèse douce d'extraction en pur `Web Audio API` (tampon bruit mis en cache, muet par défaut). |
| `showDelay` | `120` | Délai en ms avant apparition (évite tout flash sur lecture mémoire). |
| `autoClose`, `closeDelay` | `true`, `1250` | Fermeture automatique après affichage de l'état prêt. |
| `onComplete`, `onDismiss` | `undefined` | Callbacks de cycle de vie (`onDismiss` reçoit `{ reason: 'dismiss' \| 'action' }`). |
| `labels`, `mount`, `nonce` | Libellés FR, `body`, `undefined` | Personnalisation des textes, du conteneur et du nonce CSP. |

## Vérifications statiques vs Protocole de mesure navigateur

1. **Vérifications statiques & unitaires (exécutables en `< 2 s`)** :
   ```sh
   npm install
   npm run build
   npm test
   npm run test:treeshake
   npm run validate:pkg
   ```
2. **Audit E2E & WCAG 2.2 AA réel (`Playwright` + `@axe-core/playwright`)** sur `375×667` et `1440×900` :
   ```sh
   npx playwright install chromium
   npm run test:e2e
   ```
3. **Chrome DevTools & Lighthouse Timespan** : activez *CPU 4× slowdown*, *Paint flashing* et *Frame Rendering Stats* pendant un scénario `ReadableStream`, puis observez `long-animation-frame` (`LoAF`) dans la console.

## Registre des actifs & licences (Anti-disqualification NDI)

| Actif | Origine | Licence |
| :--- | :--- | :--- |
| Illustration machine & verre double paroi | 100 % `Inline SVG` original (`src/svg.js`, 0 filtre `feGaussianBlur`) | MIT |
| Icônes RSE (tasse, granulés, voilier, feuille, équitable) | 100 % `Inline SVG` original (`src/svg.js`) | MIT |
| Son d'extraction espresso (optionnel) | Synthèse procédurale `Web Audio API` (`src/audio.js`, 0 fichier audio) | MIT |
| Typographie | Pile système native (`system-ui`, 0 requête externe) | Natif navigateur |
