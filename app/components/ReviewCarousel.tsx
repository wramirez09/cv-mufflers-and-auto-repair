import { useRef } from 'react';
import { copy, type Lang } from '../data/copy';
import { featuredReviews } from '../data/shop';
import { useAfterMount } from '../hooks/useAfterMount';
import { GoogleMark } from './GoogleMark';

const gap = 24; // matches .track in global.css

/** Scrolls sideways without JavaScript. The buttons appear once they work. */
export function ReviewCarousel({ lang }: { lang: Lang }) {
  const t = copy[lang].proof;
  const track = useRef<HTMLUListElement>(null);
  const ready = useAfterMount(() => true);

  const step = (by: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const width = el.clientWidth + gap;
    const count = featuredReviews.length;
    const next = (Math.round(el.scrollLeft / width) + by + count) % count;
    el.scrollTo({ left: next * width });
  };

  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label={t.carousel}>
      <ul className="track" tabIndex={0} ref={track}>
        {featuredReviews.map((review) => (
          <li key={review.author}>
            <blockquote>
              <p lang={review.lang}>{review.quote}</p>
              <footer><GoogleMark /><span>{`${review.author}, ${review.job[lang]}`}</span></footer>
            </blockquote>
          </li>
        ))}
      </ul>
      <div className="steps" hidden={!ready}>
        <button type="button" aria-label={t.previous} onClick={() => { step(-1); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg>
        </button>
        <button type="button" aria-label={t.next} onClick={() => { step(1); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg>
        </button>
      </div>
    </div>
  );
}
