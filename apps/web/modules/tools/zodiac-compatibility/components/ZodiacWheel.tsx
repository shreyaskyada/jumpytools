import { ZODIAC_SIGNS, ELEMENT_INFO, type ZodiacSign, type Aspect } from '@repo/engines/zodiac-compatibility';

const SIZE = 300;
const C = SIZE / 2;
const R_OUT = 140;
const R_IN = 96;

// Astrological convention: Aries starts at the left (9 o'clock) and signs run counter-clockwise.
function point(r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: C + r * Math.cos(rad), y: C - r * Math.sin(rad) };
}

function segmentPath(index: number) {
  const a0 = 180 + index * 30;
  const a1 = a0 + 30;
  const o0 = point(R_OUT, a0);
  const o1 = point(R_OUT, a1);
  const i1 = point(R_IN, a1);
  const i0 = point(R_IN, a0);
  return `M${o0.x},${o0.y} A${R_OUT},${R_OUT} 0 0 0 ${o1.x},${o1.y} L${i1.x},${i1.y} A${R_IN},${R_IN} 0 0 1 ${i0.x},${i0.y} Z`;
}

const ASPECT_COLORS: Record<string, string> = {
  trine: '#16A34A',
  sextile: '#22C55E',
  conjunction: '#8B5CF6',
  opposition: '#F59E0B',
  'semi-sextile': '#94A3B8',
  square: '#EF4444',
  quincunx: '#F97316',
};

export function ZodiacWheel({ a, b, aspect }: { a: ZodiacSign; b: ZodiacSign; aspect: Aspect }) {
  const pa = point(R_IN, 195 + a.index * 30);
  const pb = point(R_IN, 195 + b.index * 30);
  const color = ASPECT_COLORS[aspect.id] ?? '#8B5CF6';

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="w-full max-w-[300px] mx-auto"
      role="img"
      aria-label={`Zodiac wheel showing ${a.name} and ${b.name}, ${aspect.degrees} degrees apart (${aspect.name})`}
    >
      {ZODIAC_SIGNS.map((sign) => {
        const active = sign.id === a.id || sign.id === b.id;
        const label = point((R_OUT + R_IN) / 2, 195 + sign.index * 30);
        const fill = ELEMENT_INFO[sign.element].color;
        return (
          <g key={sign.id}>
            <path d={segmentPath(sign.index)} fill={fill} fillOpacity={active ? 0.55 : 0.1} stroke="currentColor" strokeOpacity={0.15} />
            <text
              x={label.x}
              y={label.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={active ? 20 : 16}
              fill="currentColor"
              opacity={active ? 1 : 0.55}
            >
              {sign.symbol}
            </text>
          </g>
        );
      })}
      <circle cx={C} cy={C} r={R_IN} fill="none" stroke="currentColor" strokeOpacity={0.15} />
      {a.id === b.id ? (
        <circle cx={pa.x} cy={pa.y} r={7} fill={color} />
      ) : (
        <>
          <line x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke={color} strokeWidth={3} strokeLinecap="round" />
          <circle cx={pa.x} cy={pa.y} r={5} fill={color} />
          <circle cx={pb.x} cy={pb.y} r={5} fill={color} />
        </>
      )}
      <text x={C} y={C - 10} textAnchor="middle" fontSize={15} fontWeight={700} fill="currentColor">
        {aspect.name}
      </text>
      <text x={C} y={C + 12} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.6}>
        {aspect.degrees}° apart
      </text>
    </svg>
  );
}
