import { notFound } from '../data/copy';
import { homePath } from '../data/site';
import { CallLink } from '../components/links';
import { noindex } from '../lib/seo';
import { shop } from '../data/shop';

export const meta = () => [{ title: `${notFound.en.heading} | ${shop.name}` }, noindex];

/** Cloudflare serves this file at any unknown address, so it must not hydrate against that address. */
export const handle = { staticPage: true };

export default function NotFound() {
  return (
    <main className="not-found">
      {(['en', 'es'] as const).map((lang) => (
        <section key={lang} lang={lang}>
          {lang === 'en' ? <h1>{notFound.en.heading}</h1> : <h2>{notFound.es.heading}</h2>}
          <div className="actions">
            <a className="button button-white" href={homePath[lang]}>{notFound[lang].home}</a>
            <CallLink lang={lang} place="not-found" className="button button-line" />
          </div>
        </section>
      ))}
    </main>
  );
}
