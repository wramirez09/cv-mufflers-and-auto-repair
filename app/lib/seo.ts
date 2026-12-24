import type { MetaDescriptor } from 'react-router';
import { copy, type Lang } from '../data/copy';
import { hours, shop } from '../data/shop';
import { homePath, pageUrl, siteUrl } from '../data/site';
import { isPreview } from './env';

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;

export const noindex: MetaDescriptor = { name: 'robots', content: 'noindex, nofollow' };

const alternate = (hrefLang: string, lang: Lang): MetaDescriptor => ({
  tagName: 'link', rel: 'alternate', hrefLang, href: pageUrl(lang),
});

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  '@id': `${siteUrl}/#shop`,
  name: shop.name,
  legalName: shop.legalName,
  alternateName: shop.alternateName,
  url: pageUrl('en'),
  image: `${siteUrl}/og.jpg`,
  telephone: '+1-872-267-7100',
  address: {
    '@type': 'PostalAddress',
    streetAddress: shop.street,
    addressLocality: shop.city,
    addressRegion: shop.region,
    postalCode: shop.zip,
    addressCountry: 'US',
  },
  openingHoursSpecification: hours.flatMap((h) =>
    h.opens
      ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days.map((d) => dayNames[d]), opens: h.opens, closes: h.closes }]
      : [],
  ),
  sameAs: [shop.instagram],
};

export function homeMeta(lang: Lang): MetaDescriptor[] {
  const { title, description } = copy[lang];
  const shared: MetaDescriptor[] = [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: shop.name },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:locale', content: lang === 'es' ? 'es_US' : 'en_US' },
  ];
  // og:url and og:image are full addresses on the shop's own domain, so a preview must not claim them.
  if (isPreview) return [noindex, ...shared];
  return [
    ...shared,
    { tagName: 'link', rel: 'canonical', href: pageUrl(lang) },
    alternate('en', 'en'),
    alternate('es', 'es'),
    alternate('x-default', 'en'),
    { property: 'og:url', content: pageUrl(lang) },
    { property: 'og:image', content: `${siteUrl}/og.jpg` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { 'script:ld+json': schema },
  ];
}

export const langFromPath = (pathname: string): Lang =>
  pathname === '/es' || pathname.startsWith(homePath.es) ? 'es' : 'en';
