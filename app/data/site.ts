import type { Lang } from './copy';

/** The address on the shop's sign. Confirm the owner still controls it before launch. */
export const siteUrl = 'https://www.cvmufflers.com';

export const homePath: Record<Lang, string> = { en: '/', es: '/es/' };

export const pageUrl = (lang: Lang) => siteUrl + homePath[lang];
