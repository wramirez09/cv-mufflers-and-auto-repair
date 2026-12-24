import { copy, type Lang } from '../data/copy';
import { CallLink, LanguageLink } from './links';

/** Both languages side by side, with the current one filled in. */
function LanguageSwitch({ lang }: { lang: Lang }) {
  return (
    <div className="lang" role="group" aria-label={copy[lang].languageLabel}>
      {(['en', 'es'] as const).map((code) =>
        code === lang
          ? <span key={code} aria-current="true">{code.toUpperCase()}</span>
          : <LanguageLink key={code} lang={lang} place="header" short />,
      )}
    </div>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <header className="top">
      <a className="wordmark" href="#main">CV Mufflers <span>&amp; Auto Repair</span></a>
      <nav aria-label={t.navLabel}>
        <a className="jump" href="#exhaust">{t.nav.exhaust}</a>
        <a className="jump" href="#prices">{t.nav.prices}</a>
        <a className="jump" href="#repairs">{t.nav.repairs}</a>
        <a className="jump" href="#visit">{t.nav.visit}</a>
        <LanguageSwitch lang={lang} />
        <CallLink lang={lang} place="header" className="phone" />
      </nav>
    </header>
  );
}
