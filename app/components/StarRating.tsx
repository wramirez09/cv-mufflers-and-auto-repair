import { copy, fill, type Lang } from '../data/copy';
import { reviews } from '../data/shop';
import { usePlayOnce } from '../hooks/usePlayOnce';

const star = 'l13.9 29.6 32.1 3.8-23.9 22.1 6.3 32.1-28.4-15.8-28.4 15.8 6.3-32.1-23.9-22.1 32.1-3.8z';
const centers = [46, 148, 250, 352, 454];

/** Five full stars for the 5.0 average. They sweep in from the left the first time they are on screen. */
export function StarRating({ lang }: { lang: Lang }) {
  const ref = usePlayOnce<SVGSVGElement>('stars', { threshold: 0.5, entrance: true });
  return (
    <svg
      ref={ref}
      className="stars"
      viewBox="0 0 500 88"
      preserveAspectRatio="xMinYMid meet"
      role="img"
      aria-label={fill(copy[lang].proof.stars, { average: reviews.average })}
    >
      {centers.map((x) => <path key={x} d={`M${x} 0${star}`} />)}
    </svg>
  );
}
