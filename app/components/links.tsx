import { copy, type Lang } from '../data/copy';
import { homePath } from '../data/site';
import { shop } from '../data/shop';

interface TapProps {
  lang: Lang;
  place: string;
  className?: string;
}

export function CallLink({ lang, place, className, label }: TapProps & { label?: string }) {
  return (
    <a className={className} href={shop.phoneHref} data-track="call_tap" data-place={place}>
      {label ?? `${copy[lang].call} ${shop.phoneDisplay}`}
    </a>
  );
}

export function DirectionsLink({ lang, place, className }: TapProps) {
  return (
    <a className={className} href={shop.directions} data-track="directions_tap" data-place={place}>
      {copy[lang].directions}
    </a>
  );
}

/** A plain link, so the other language loads as its own prerendered page and starts at the top. */
export function LanguageLink({ lang, place, className }: TapProps) {
  const other = lang === 'en' ? 'es' : 'en';
  return (
    <a className={className} href={homePath[other]} lang={other} hrefLang={other} data-track="language_switch" data-place={place}>
      {copy[lang].switchTo}
    </a>
  );
}
