import { clock, copy, type Lang } from '../data/copy';
import { hours, shop } from '../data/shop';
import { useAfterMount } from '../hooks/useAfterMount';
import { CallLink, DirectionsLink } from './links';

/** Today's day number on the shop's clock, not the visitor's. */
const chicagoDay = () => {
  const day = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short' }).format(new Date());
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(day);
};

export function Visit({ lang }: { lang: Lang }) {
  const t = copy[lang].visit;
  const today = useAfterMount(chicagoDay);
  return (
    <section className="visit" id="visit" aria-labelledby="visit-title">
      <h2 id="visit-title">{t.heading}</h2>
      <div className="visit-grid">
        <div>
          <address>{shop.street}<br />{`${shop.city}, ${shop.region} ${shop.zip}`}</address>
          <p className="near">{t.near}</p>
          <div className="actions">
            <CallLink lang={lang} place="visit" className="button button-white" />
            <DirectionsLink lang={lang} place="visit" className="button button-line" />
          </div>
        </div>
        <div>
          <h3>{t.hoursLabel}</h3>
          <dl className="hours">
            {hours.map((h) => (
              <div key={h.id} className={h.days.some((day) => day === today) ? 'is-today' : undefined}>
                <dt>{t.days[h.id]}</dt>
                <dd>{h.opens ? `${clock(h.opens)} ${t.to} ${clock(h.closes)}` : t.closed}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3>{t.readyTitle}</h3>
          <ul className="ready">{t.ready.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
