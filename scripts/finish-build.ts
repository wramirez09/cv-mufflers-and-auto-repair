import { rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { homePath, pageUrl, siteUrl } from '../app/data/site';
import { siteMode, type Env } from './site-mode';

const sharedHeaders = `/assets/*
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
`;

const alternates = [
  ['en', homePath.en],
  ['es', homePath.es],
  ['x-default', homePath.en],
].map(([lang, to]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${siteUrl}${to}"/>`).join('');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${(['en', 'es'] as const).map((lang) => `<url><loc>${pageUrl(lang)}</loc>${alternates}</url>`).join('\n')}
</urlset>
`;

/** Adds the files that sit beside the pages: 404.html, _headers, robots.txt and, in live mode, sitemap.xml. */
export async function finishBuild(buildDirectory: string, env: Env) {
  const mode = siteMode(env);
  const live = mode === 'live';
  const out = (file: string) => path.join(buildDirectory, 'client', file);

  await rename(out('404/index.html'), out('404.html'));
  await rm(out('404'), { recursive: true });
  // React Router's fallback for routes that were not prerendered. There are none.
  await rm(out('__spa-fallback.html'), { force: true });

  await writeFile(out('_headers'), live ? sharedHeaders : `${sharedHeaders}  X-Robots-Tag: noindex, nofollow\n`);
  // Preview mode allows crawling too: a crawler has to load the page to see its noindex.
  await writeFile(out('robots.txt'), `User-agent: *\nAllow: /\n${live ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`);
  if (live) await writeFile(out('sitemap.xml'), sitemap);

  console.log(`Built in ${mode} mode`);
}
