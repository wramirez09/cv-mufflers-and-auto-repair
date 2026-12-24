import { copy, type Lang } from '../data/copy';
import { CallLink, LanguageLink } from './links';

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
        <LanguageLink lang={lang} place="header" className="lang" />
        <CallLink lang={lang} place="header" className="phone" />
      </nav>
    </header>
  );
}
