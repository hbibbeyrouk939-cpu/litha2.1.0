export type LithaTheme = 'light' | 'dark' | 'auto';
export type LithaBeverage = 'espresso' | 'lungo' | 'cappuccino';
export type LithaPresentation = 'modal' | 'adaptive';
export type LithaEcoIcon = 'cup' | 'wood' | 'sail' | 'leaf' | 'handshake';
export type LithaDismissReason = 'dismiss' | 'action';
export type LithaMessageMode = 'mixed' | 'rse' | 'fun';

export interface LithaEcoTip {
  icon?: LithaEcoIcon;
  text: string;
}

export interface LithaLabels {
  brand?: string;
  tagline?: string;
  motto?: string;
  title?: string;
  ready?: string;
  waiting?: string;
  pouring?: string;
  finalizing?: string;
  served?: string;
  readyNote?: string;
  dismiss?: string;
  continue?: string;
  progress?: string;
  dockRegion?: string;
  minimize?: string;
  restore?: string;
  dismissReceipt?: string;
  soundOn?: string;
  soundOff?: string;
}

export interface LithaTrackOptions {
  initialPercent?: number | null;
  signal?: AbortSignal;
}

export interface LithaEventMap {
  'litha-open': CustomEvent<void>;
  'litha-progress': CustomEvent<{ progress: number | null }>;
  'litha-ready': CustomEvent<void>;
  'litha-close': CustomEvent<void>;
}

export interface LithaLoaderOptions {
  theme?: LithaTheme;
  beverage?: LithaBeverage;
  accent?: string;
  paper?: string;
  labels?: LithaLabels;
  showEcoTips?: boolean;
  messageMode?: LithaMessageMode;
  ecoTips?: LithaEcoTip[];
  sound?: boolean;
  showDelay?: number;
  autoClose?: boolean;
  closeDelay?: number;
  mount?: ParentNode;
  nonce?: string;
  presentation?: LithaPresentation;
  reducedMotion?: boolean;
  onComplete?: () => void;
  onDismiss?: (detail: { reason: LithaDismissReason }) => void;
}

export interface LithaLoaderInstance {
  show(initialPercent?: number | null): void;
  setProgress(next: number | null): void;
  complete(): void;
  hide(): void;
  track<T>(
    operation:
      | Promise<T>
      | ((update: (percent: number | null) => void, signal: AbortSignal) => Promise<T>),
    config?: number | null | LithaTrackOptions
  ): Promise<T>;
  destroy(): void;
  setTheme(nextTheme: LithaTheme): void;
  setBeverage(nextBeverage: LithaBeverage): void;
  setReducedMotion(flag: boolean): void;
}

export interface LithaPreviewOptions {
  level?: number;
  state?: 'preview' | 'running' | 'ready';
  beverage?: LithaBeverage;
  unknown?: boolean;
  theme?: LithaTheme;
  reducedMotion?: boolean;
  nonce?: string;
}

export interface LithaPreviewElement extends HTMLDivElement {
  update(options?: LithaPreviewOptions): void;
}

export declare function createLithaLoader(options?: LithaLoaderOptions): LithaLoaderInstance;
export declare function createCoffeePreview(options?: LithaPreviewOptions): LithaPreviewElement;

export declare class LithaCoffeeLoaderElement extends HTMLElement {
  static readonly observedAttributes: string[];
  open: boolean;
  progress: number | null;
  theme: LithaTheme;
  beverage: LithaBeverage;

  track<T>(
    operation:
      | Promise<T>
      | ((update: (percent: number | null) => void, signal: AbortSignal) => Promise<T>),
    config?: number | null | LithaTrackOptions
  ): Promise<T>;

  addEventListener<K extends keyof LithaEventMap>(
    type: K,
    listener: (this: LithaCoffeeLoaderElement, ev: LithaEventMap[K]) => unknown,
    options?: boolean | AddEventListenerOptions
  ): void;
  addEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions
  ): void;

  removeEventListener<K extends keyof LithaEventMap>(
    type: K,
    listener: (this: LithaCoffeeLoaderElement, ev: LithaEventMap[K]) => unknown,
    options?: boolean | EventListenerOptions
  ): void;
  removeEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | EventListenerOptions
  ): void;
}

export declare function defineLithaLoader(tagName?: string): void;

declare global {
  interface HTMLElementTagNameMap {
    'litha-coffee-loader': LithaCoffeeLoaderElement;
  }
}
