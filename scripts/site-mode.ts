export type Env = Record<string, string | undefined>;

export function siteMode(env: Env) {
  const mode = env.VITE_SITE_MODE || 'preview';
  if (mode !== 'preview' && mode !== 'live') throw new Error(`VITE_SITE_MODE must be "preview" or "live", not "${mode}"`);
  return mode;
}
