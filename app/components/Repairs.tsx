import { copy, type Lang } from '../data/copy';
import { photos } from '../generated/photos';
import { CallLink } from './links';
import { Picture } from './Picture';

export function Repairs({ lang }: { lang: Lang }) {
  const t = copy[lang].repairs;
  return (
    <section className="repairs" id="repairs" aria-labelledby="repairs-title">
      <Picture className="wide" photo={photos.welding} alt={t.photoAlt} sizes="(min-width: 463px) 100vw, 463px" />
      <div className="panel">
        <h2 id="repairs-title">{t.heading}</h2>
        <ul className="services">{t.list.map((service) => <li key={service}>{service}</li>)}</ul>
        <CallLink lang={lang} place="repairs" className="button button-red" label={t.cta} />
      </div>
    </section>
  );
}
