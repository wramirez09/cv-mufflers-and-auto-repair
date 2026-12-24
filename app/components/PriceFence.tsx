import { copy, type Lang } from '../data/copy';
import { prices } from '../data/shop';
import { usePlayOnce } from '../hooks/usePlayOnce';

function Price({ dollars, cents }: { dollars: string; cents: string }) {
  return <p className="price">{`$${dollars}`}{cents && <span className="cents">{cents}</span>}</p>;
}

function PriceRange({ from, to, word }: { from: string; to: string; word: string }) {
  return <p className="price">{`$${from}`}<span className="to">{word}</span>{`$${to}`}</p>;
}

export function PriceFence({ lang }: { lang: Lang }) {
  const t = copy[lang].fence;
  const pickets = usePlayOnce<HTMLDivElement>('fence', { rootMargin: '0px 0px -50% 0px', entrance: true });
  return (
    <section className="fence" id="prices" aria-labelledby="fence-title">
      <div className="fence-head">
        <h2 id="fence-title">{t.heading}</h2>
        <p>{t.note}</p>
      </div>
      <div className="pickets" ref={pickets}>
        <div className="banner banner-muffler">
          <h3>{t.muffler.name}</h3>
          <p className="detail">{t.muffler.detail}</p>
          <Price {...prices.muffler} />
        </div>
        <div className="banner banner-flexPipe">
          <h3>{t.flexPipe.name}</h3>
          <p className="detail">{t.flexPipe.detail}</p>
          <Price {...prices.flexPipe} />
        </div>
        <div className="banner banner-brakes">
          <h3>{t.brakes.name}</h3>
          <div className="offer">
            <p className="detail">{t.brakes.detail}</p>
            <Price {...prices.brakes} />
          </div>
          <div className="offer">
            <p className="detail">{t.brakes.detailLarge}</p>
            <Price {...prices.brakesLarge} />
          </div>
        </div>
        <div className="banner banner-converters">
          <h3>{t.converters.name}</h3>
          <div className="offer">
            <p className="detail">{t.converters.federal}</p>
            <PriceRange {...prices.convertersFederal} word={t.converters.to} />
          </div>
          <div className="offer">
            <p className="detail">{t.converters.directFit}</p>
            <PriceRange {...prices.convertersDirectFit} word={t.converters.to} />
          </div>
        </div>
      </div>
    </section>
  );
}
