interface ImportMetaEnv {
  readonly VITE_SITE_MODE?: 'preview' | 'live';
  readonly VITE_GA_ID?: string;
}

interface Window {
  gtag?: (...args: unknown[]) => void;
}
