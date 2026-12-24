import type { ReactNode } from 'react';
import { Links, Meta, Outlet, Scripts, useLocation, useMatches } from 'react-router';
import { PreviewBar } from './components/PreviewBar';
import { useTracking } from './hooks/useTracking';
import { gaId, isPreview } from './lib/env';
import { langFromPath } from './lib/seo';
import './styles/global.css';
import './styles/extras.css';

const preloadFont = (file: string) =>
  ({ rel: 'preload', href: `/fonts/${file}.woff2`, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' }) as const;

export const links = () => [
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  preloadFont('barlow-condensed-latin-800-italic'),
  preloadFont('barlow-latin-400-normal'),
];

function Analytics({ id }: { id: string }) {
  const setup = `window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
window.gtag('js', new Date());
window.gtag('config', ${JSON.stringify(id)});`;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`} />
      <script dangerouslySetInnerHTML={{ __html: setup }} />
    </>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const lang = langFromPath(useLocation().pathname);
  const isStatic = useMatches().some(({ handle }) => typeof handle === 'object' && handle !== null && 'staticPage' in handle);
  return (
    <html lang={lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#C1272D" />
        <Meta />
        <Links />
      </head>
      <body>
        {isPreview && <PreviewBar lang={lang} />}
        {children}
        {gaId && <Analytics id={gaId} />}
        {!isStatic && <Scripts />}
      </body>
    </html>
  );
}

export default function App() {
  useTracking();
  return <Outlet />;
}
