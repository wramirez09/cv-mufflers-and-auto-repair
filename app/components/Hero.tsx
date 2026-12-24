import { copy, fill, type Lang } from '../data/copy';
import { reviews } from '../data/shop';
import { CallLink, DirectionsLink } from './links';

export function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang].hero;
  return (
    <section className="hero">
      <h1 className={`h1-${lang}`}>
        <span className="rattle">{t.line1}</span>{' '}
        <span>{t.line2}</span>
      </h1>
      <div className="hero-row">
        <p className="hero-sub">{t.sub}</p>
        <div className="actions">
          <CallLink lang={lang} place="hero" className="button button-white" />
          <DirectionsLink lang={lang} place="hero" className="button button-line" />
        </div>
        <p className="hero-rating">
          <a href="#reviews"><strong>{reviews.average}</strong>{` ${fill(t.rating, { total: reviews.total })}`}</a>
        </p>
      </div>
    </section>
  );
}
