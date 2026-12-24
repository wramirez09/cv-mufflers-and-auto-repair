import { copy, type Lang } from '../data/copy';
import { CallLink, DirectionsLink } from './links';

/** Fixed to the bottom of the screen on phones. */
export function CallBar({ lang }: { lang: Lang }) {
  return (
    <div className="callbar">
      <CallLink lang={lang} place="callbar" className="button button-red" label={copy[lang].call} />
      <DirectionsLink lang={lang} place="callbar" className="button button-navy-line" />
    </div>
  );
}
