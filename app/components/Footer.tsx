import { copy, type Lang } from '../data/copy';
import { shop } from '../data/shop';
import { LanguageLink } from './links';

export function Footer({ lang }: { lang: Lang }) {
  const { nav } = copy[lang];
  return (
    <footer className="bottom">
      <p>{shop.legalName}<br />{`${shop.street}, ${shop.city}, ${shop.region} ${shop.zip}`}</p>
      <ul>
        <li><a href="#exhaust">{nav.exhaust}</a></li>
        <li><a href="#prices">{nav.prices}</a></li>
        <li><a href="#repairs">{nav.repairs}</a></li>
        <li><a href="#visit">{nav.visit}</a></li>
        <li><a href={shop.instagram}>Instagram</a></li>
        <li><LanguageLink lang={lang} place="footer" /></li>
      </ul>
    </footer>
  );
}
