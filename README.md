# Litha Coffee Loading · v2.2.0

> **Défi La Nuit de l'Info 2026 (20ᵉ édition)** — *Litha Coffee Loading : Faites couler le café, pas les performances !*
> Partenaire : **Litha Espresso Chartres** (Hub Lycée Fulbert) · Licence **MIT** · **0 dépendance d'exécution**

- **Démo interactive & Comptoir (Vercel)** : https://litha210-yz6z.vercel.app/ (ou `./index.html` / `./demo/standalone.html` hors-ligne)
- **Hub de preuve Jury (`/defis`)** : https://litha210-yz6z.vercel.app/defis (scénario de vérification en 15 secondes + matrice 17/17)
- **Dépôt GitHub** : https://github.com/hbibbeyrouk939-cpu/litha2.1.0
- **Journal des changements** : [`CHANGELOG.md`](./CHANGELOG.md)

## Poids vérifié du build (synchronisé automatiquement par `npm run build`)

- `dist/litha.js` : **44 292 B brut** (**14.76 Ko gzip** · **13.07 Ko brotli**)
- `dist/element.js` : **179 B brut** (**0.14 Ko gzip**)

> **Format de module :** paquet **ESM pur** (`"type": "module"`, validé par `publint` et `@arethetypeswrong/cli`). Depuis un projet CommonJS, utilisez l'importation dynamique `const { createLithaLoader } = await import('@hbib3/litha-coffee-loading');`.

## Points clés de la v2.2.0 (17 / 17 `Elements attendus`)

- **0 dépendance d'exécution & poids maîtrisé** : code source modulaire sous `src/`, bundle ESM minifié sous `< 15 Ko gzip` (SVG + CSS + Web Audio procédural inclus), types TypeScript complets (`dist/litha.d.ts`, `dist/element.d.ts`) et **sécurité SSR** vérifiée dans un processus Node isolé (`test/ssr.test.js`).
- **Direction artistique Litha Espresso & physique d'extraction** : machine professionnelle **Dark Inox** en Inline SVG original (`viewBox="0 0 320 264"`), verre double paroi avec ménisque, jets visqueux *Queue de Souris* + ondes d'impact, 3 boissons (`espresso`, `lungo`, `cappuccino` avec dôme de mousse), vapeur en rubans de soie (`0 feGaussianBlur`), et chorégraphie de service à `100 %` (*Specular Glint* + *Cup Settle*).
- **Messages humoristiques & engagements RSE officiels** : option `messageMode: 'mixed' | 'rse' | 'fun'` alternant traits d'humour développeur/café et engagements vérifiés **Litha Espresso** (torréfaction granulés de bois `−70 % de CO₂`, **Vincent Ballot · MOF Torréfacteur**, voilier-cargo Colombie, éco-conception **Think+**).
- **Audio procédural physique (`Web Audio API`, muet par défaut)** : pompe triangulaire filtrée (*Missing Fundamental* audible sur laptop/mobile), résonance de cavité évolutive selon la progression (`1050 → 2050 Hz`), et carillon céramique doux `D5 → G5` à `100 %`.
- **Accessibilité WCAG 2.2 AA/AAA & tests automatisés** : `12/12` tests unitaires/SSR Node + `5/5` tests E2E Playwright + `@axe-core/playwright` (`0` violation sur `375×667` et `1440×900`, `0 px` décalage de hauteur, `prefers-reduced-motion`).

## Installation

```sh
npm install @hbib3/litha-coffee-loading
```

## Intégration multi-frameworks (Vanilla JS, Web Component, React, Vue.js, Angular)

### 1. Vanilla JS / `ReadableStream` + `AbortSignal`

```js
import { createLithaLoader } from '@hbib3/litha-coffee-loading';

const coffee = createLithaLoader({
  theme: 'auto',             // 'light' | 'dark' | 'auto'
  beverage: 'espresso',      // 'espresso' | 'lungo' | 'cappuccino'
  messageMode: 'mixed',      // 'mixed' | 'rse' | 'fun'
  presentation: 'adaptive',  // 'modal' | 'adaptive'
  accent: '#0B663A',
  onComplete: () => console.log('Café prêt !'),
  onDismiss: ({ reason }) => console.log('Fermé par :', reason),
});

await coffee.track(
  async (update, signal) => {
    const res = await fetch('/api/catalogue', { signal });
    update(100);
    return res.json();
  },
  { initialPercent: 0, signal: AbortSignal.timeout(15_000) }
);
```

### 2. Web Component universel (`@hbib3/litha-coffee-loading/element`)

```html
<script type="module">
  import '@hbib3/litha-coffee-loading/element';
</script>

<litha-coffee-loader
  open
  progress="35"
  theme="light"
  beverage="cappuccino"
  message-mode="fun"
  presentation="adaptive">
</litha-coffee-loader>
```

### 3. React / Next.js (compatible SSR)

```tsx
import { useEffect, useRef } from 'react';
import { createLithaLoader, type LithaLoaderInstance } from '@hbib3/litha-coffee-loading';

export function CatalogueFetcher() {
  const loaderRef = useRef<LithaLoaderInstance | null>(null);

  useEffect(() => {
    loaderRef.current = createLithaLoader({ theme: 'auto', messageMode: 'mixed', presentation: 'adaptive' });
    return () => loaderRef.current?.destroy();
  }, []);

  return (
    <button onClick={() => loaderRef.current?.track((u, signal) => fetch('/api/products', { signal }).then(r => { u(100); return r.json(); }), 0)}>
      Charger le catalogue
    </button>
  );
}
```

### 4. Vue.js 3 (`<script setup>`)

```vue
<script setup>
import { onMounted, onUnmounted } from 'vue';
import { createLithaLoader } from '@hbib3/litha-coffee-loading';

let coffee;
onMounted(() => {
  coffee = createLithaLoader({ theme: 'auto', beverage: 'lungo', messageMode: 'mixed' });
});
onUnmounted(() => coffee?.destroy());

const loadData = () =>
  coffee.track((update, signal) =>
    fetch('/api/data', { signal }).then((r) => { update(100); return r.json(); }), 0
  );
</script>

<template>
  <button @click="loadData">Lancer un lungo</button>
</template>
```

### 5. Angular (`CUSTOM_ELEMENTS_SCHEMA`)

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import '@hbib3/litha-coffee-loading/element';

@Component({
  selector: 'app-coffee-demo',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<litha-coffee-loader [attr.open]="loading ? '' : null" [attr.progress]="pct" message-mode="mixed"></litha-coffee-loader>`,
})
export class CoffeeDemoComponent {
  loading = true;
  pct = 65;
}
```

## Options de configuration

| Option | Valeur par défaut | Description |
| :--- | :--- | :--- |
| `theme` | `'light'` | `'light'` (`#FAF8F2` / `#0B663A`), `'dark'` (`#0C1511` / `#4ADE80`), ou `'auto'`. |
| `beverage` | `'espresso'` | `'espresso'`, `'lungo'` ou `'cappuccino'` (crema/dôme de mousse dédiés). |
| `messageMode` | `'mixed'` | `'mixed'` (humour + RSE), `'fun'` (humour dev/café), ou `'rse'` (engagements Litha). |
| `accent`, `paper` | `#0B663A`, `#FAF8F2` | Surcharge directe ou via `--litha-accent` et `--litha-paper`. |
| `presentation` | `'modal'` | En `'adaptive'`, `Échap` glisse vers un `.dock` discret (`role="region"`, `inert` hors écran). |
| `showEcoTips`, `ecoTips` | `true`, auto | Active/personnalise les messages rotatifs (`{ icon, text }`). |
| `sound` | `false` | Synthèse `Web Audio API` (pompe triangulaire, résonance progressive, carillon `D5→G5`, muet par défaut). |
| `showDelay`, `autoClose`, `closeDelay` | `120`, `true`, `1250` | Anti-flash et fermeture automatique après l'état prêt. |
| `onComplete`, `onDismiss` | `undefined` | Callbacks de cycle de vie (`{ reason: 'dismiss' \| 'action' }`). |
| `labels`, `mount`, `nonce` | Libellés FR, `body`, `undefined` | Personnalisation complète des textes, du conteneur et du nonce CSP. |

## Vérifications & tests automatisés

```sh
npm install
npm run build
npm test
npm run test:treeshake
npm run validate:pkg
npx playwright install chromium
npm run test:e2e
```

## Registre des actifs & licences (Anti-disqualification NDI)

| Actif | Origine | Licence |
| :--- | :--- | :--- |
| Illustration machine Dark Inox & verre double paroi | 100 % `Inline SVG` original (`src/svg.js`, 0 `feGaussianBlur`) | MIT |
| Icônes RSE & vapeur en rubans de soie | 100 % `Inline SVG` original (`src/svg.js`) | MIT |
| Son d'extraction & carillon `D5→G5` (optionnel) | Synthèse procédurale `Web Audio API` (`src/audio.js`, 0 fichier audio) | MIT |
| Typographie | Pile système native (`system-ui`, 0 requête externe) | Natif navigateur |
