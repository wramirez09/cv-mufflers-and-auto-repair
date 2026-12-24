import { copy, fill, smallNumbers, type Lang } from '../data/copy';
import { featuredReviews, reviews, shop } from '../data/shop';
import { ReviewCarousel } from './ReviewCarousel';
import { StarRating } from './StarRating';

export function Reviews({ lang }: { lang: Lang }) {
  const t = copy[lang].proof;
  const { average, total, fiveStar } = reviews;
  const rest = total - fiveStar;
  return (
    <section className="proof" id="reviews" aria-labelledby="proof-title">
      <div className="proof-text">
        <h2 id="proof-title">{fill(t.heading, { five: fiveStar, total })}</h2>
        <p>{fill(t.sub, { average, rest: smallNumbers[lang][rest] ?? rest })}</p>
        <p>
          <a className="text-link" href={shop.googleListing} data-track="reviews_tap" data-place="reviews">{t.link}</a>
        </p>
        {featuredReviews.length > 0 && <ReviewCarousel lang={lang} />}
      </div>
      <StarRating lang={lang} />
    </section>
  );
}
