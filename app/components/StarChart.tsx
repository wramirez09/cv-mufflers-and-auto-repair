import { copy, fill, type Lang } from '../data/copy';
import { reviews } from '../data/shop';
import { usePlayOnce } from '../hooks/usePlayOnce';

const perRow = 25;
const size = 20;
const rows = reviews.total / perRow;
const star = 'M10 2.6l2.2 4.7 5.1.6-3.8 3.5 1 5.1-4.5-2.5-4.5 2.5 1-5.1L2.7 7.9l5.1-.6z';

/** One star for each Google review. CSS fills the rows in turn. */
export function StarChart({ lang }: { lang: Lang }) {
  const ref = usePlayOnce<SVGSVGElement>('stars', { threshold: 0.5, entrance: true });
  return (
    <svg
      ref={ref}
      className="stars"
      viewBox={`0 0 ${perRow * size} ${rows * size}`}
      role="img"
      aria-label={fill(copy[lang].proof.chart, { total: reviews.total, five: reviews.fiveStar })}
    >
      <defs>
        <pattern id="star-empty" width={size} height={size} patternUnits="userSpaceOnUse">
          <path className="star-line" d={star} />
        </pattern>
        <pattern id="star" width={size} height={size} patternUnits="userSpaceOnUse">
          <rect className="stars-mask" width={size} height={size} />
          <path d={star} />
        </pattern>
      </defs>
      <rect className="stars-empty" width={perRow * size} height={rows * size} fill="url(#star-empty)" />
      <g className="stars-full" fill="url(#star)">
        {Array.from({ length: rows }, (_, row) => (
          <rect key={row} y={row * size} width={Math.min(perRow, reviews.fiveStar - row * perRow) * size} height={size} />
        ))}
      </g>
    </svg>
  );
}
