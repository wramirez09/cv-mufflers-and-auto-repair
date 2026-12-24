import { usePlayOnce } from '../hooks/usePlayOnce';

export type Part = 'flex' | 'converter' | 'pipes' | 'muffler';

/** Four puffs from each tailpipe. CSS starts them two at a time. */
const puffs = Array.from({ length: 8 }, (_, id) => ({ id, y: id % 2 ? 159 : 81 }));
const ribs = Array.from({ length: 9 }, (_, i) => 126 + i * 15);

/**
 * One quarter of the exhaust line. Every drawing is 360 x 240 with the pipe centred at y = 120,
 * so four of them butt together into one system. On phones CSS turns each a quarter turn.
 */
export function ExhaustPart({ part }: { part: Part }) {
  const steel = `url(#${part}-steel)`;
  const dull = `url(#${part}-dull)`;
  // Shakes the loose hanger and clamp.
  const pipes = usePlayOnce<SVGSVGElement>('pipes', { threshold: 0.6, mark: '.body' });
  return (
    <svg ref={part === 'pipes' ? pipes : undefined} viewBox="0 0 360 240" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${part}-steel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5E667C" /><stop offset=".16" stopColor="#F5F7FB" /><stop offset=".36" stopColor="#C6CBD8" /><stop offset=".74" stopColor="#7B8399" /><stop offset="1" stopColor="#3A4056" />
        </linearGradient>
        <linearGradient id={`${part}-dull`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4B5268" /><stop offset=".18" stopColor="#D5D9E3" /><stop offset=".42" stopColor="#A2A9BA" /><stop offset=".8" stopColor="#626A80" /><stop offset="1" stopColor="#2E3448" />
        </linearGradient>
      </defs>
      {part !== 'muffler' && <rect x="-1" y="103" width="362" height="34" fill={steel} />}

      {part === 'flex' && (
        <g className="body">
          <rect x="62" y="86" width="13" height="68" rx="3" fill={dull} />
          <rect x="76" y="86" width="13" height="68" rx="3" fill={steel} />
          <circle cx="75.5" cy="94" r="5" fill="#2E3448" /><circle cx="75.5" cy="146" r="5" fill="#2E3448" />
          <rect x="120" y="92" width="146" height="56" fill="#2E3448" />
          {ribs.map((x) => <rect key={x} x={x} y="82" width="12" height="76" rx="6" fill={steel} />)}
          <rect x="106" y="92" width="20" height="56" rx="3" fill={steel} />
          <rect x="260" y="92" width="20" height="56" rx="3" fill={steel} />
        </g>
      )}

      {part === 'converter' && (
        <g className="body">
          <path d="M83 78 C 78 44 104 40 132 26" fill="none" stroke="#2E3448" strokeWidth="6" strokeLinecap="round" />
          <rect x="72" y="74" width="22" height="32" rx="3" fill="#8C93A6" /><rect x="68" y="92" width="30" height="10" rx="2" fill="#C6CBD8" />
          <path d="M62 103 L112 64 H252 L302 103 V137 L252 176 H112 L62 137 Z" fill={steel} />
          <rect x="112" y="60" width="140" height="120" rx="8" fill={dull} />
          {[134, 158, 182, 206, 230].map((x) => <rect key={x} x={x - 4} y="70" width="8" height="100" rx="4" fill={steel} />)}
          <rect x="54" y="98" width="10" height="44" rx="3" fill={dull} /><rect x="300" y="98" width="10" height="44" rx="3" fill={dull} />
        </g>
      )}

      {part === 'pipes' && (
        <g className="body">
          <g className="loose-hanger">
            <path d="M106 104 V66 H136 V44" fill="none" stroke="#8C93A6" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
            <rect x="121" y="18" width="30" height="42" rx="14" fill="#0B1430" stroke="#4B5268" strokeWidth="3" /><circle cx="136" cy="29" r="5" fill="#C6CBD8" /><circle cx="136" cy="48" r="5" fill="#C6CBD8" />
            <rect x="96" y="98" width="20" height="44" rx="4" fill={dull} />
          </g>
          <g className="loose-clamp">
            <rect x="214" y="94" width="58" height="52" rx="5" fill={dull} />
            <rect x="222" y="94" width="8" height="52" fill={steel} /><rect x="256" y="94" width="8" height="52" fill={steel} />
            <rect x="220" y="146" width="12" height="20" rx="2" fill="#8C93A6" /><rect x="254" y="146" width="12" height="20" rx="2" fill="#8C93A6" />
            <rect x="216" y="156" width="20" height="8" rx="2" fill="#D5D9E3" /><rect x="250" y="156" width="20" height="8" rx="2" fill="#D5D9E3" />
          </g>
        </g>
      )}

      {part === 'muffler' && (
        <>
          <g className="body">
            <rect x="-1" y="103" width="80" height="34" fill={steel} />
            <rect x="236" y="66" width="86" height="30" fill={steel} /><rect x="236" y="144" width="86" height="30" fill={steel} />
            <rect x="50" y="40" width="204" height="160" rx="42" fill={steel} />
            <path d="M82 41 V199 M222 41 V199" stroke="#4B5268" strokeWidth="4" />
            <rect x="100" y="66" width="104" height="14" rx="7" fill={dull} /><rect x="100" y="113" width="104" height="14" rx="7" fill={dull} /><rect x="100" y="160" width="104" height="14" rx="7" fill={dull} />
            <path d="M288 62 H338 V100 H288 Z M288 140 H338 V178 H288 Z" fill={steel} />
            <ellipse cx="338" cy="81" rx="9" ry="19" fill="#0B1430" stroke="#F5F7FB" strokeWidth="3" /><ellipse cx="338" cy="159" rx="9" ry="19" fill="#0B1430" stroke="#F5F7FB" strokeWidth="3" />
            <rect x="40" y="96" width="14" height="48" rx="3" fill={dull} />
          </g>
          <g className="puffs" fill="#dce1f0">
            {puffs.map(({ id, y }) => <circle key={id} cx="348" cy={y} r="9" />)}
          </g>
        </>
      )}
    </svg>
  );
}
