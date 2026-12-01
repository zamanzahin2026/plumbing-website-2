import React, { useMemo } from 'react';

export interface DialGaugeProps {
  cx: number;
  cy: number;
  R: number;
  label: string;
  unit: string;
  needleAngleDeg: number;
  liveValue?: number;
  fadeDelay?: string;
  isHeroMain?: boolean;
  className?: string;
  /** Optional raw inline SVG mode (no outer <svg>) vs standalone <svg> */
  standalone?: boolean;
  size?: number;
}

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, radius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, radius, startAngle);
  const end = polarToCartesian(cx, cy, radius, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

/**
 * Shared analog pressure/severity gauge used in the Hero pipe network and Triage severity meter.
 * SVG 0 deg = right (3 o'clock), 90 deg = bottom, 140 deg = lower-left, 40 deg = lower-right.
 * Sweep goes 260 deg clockwise from 140 deg through 270 deg (top) to 40 deg (360 + 40 = 400).
 */
export const DialGauge: React.FC<DialGaugeProps> = ({
  cx,
  cy,
  R,
  label,
  unit,
  needleAngleDeg,
  liveValue,
  fadeDelay = '1.0s',
  isHeroMain = false,
  className = '',
  standalone = false,
  size,
}) => {
  const rTick = R - 22;

  const ticks = useMemo(() => {
    const arr: {
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      major: boolean;
      danger: boolean;
    }[] = [];
    // 140 to 400 in steps of 10 => 27 ticks (260 deg sweep)
    for (let deg = 140, idx = 0; deg <= 400; deg += 10, idx += 1) {
      const major = idx % 2 === 0;
      const len = major ? 12 : 6;
      const danger = deg >= 350; // last ~5-6 ticks near lower-right red zone
      const p1 = polarToCartesian(0, 0, rTick, deg);
      const p2 = polarToCartesian(0, 0, rTick - len, deg);
      arr.push({
        x1: p1.x,
        y1: p1.y,
        x2: p2.x,
        y2: p2.y,
        major,
        danger,
      });
    }
    return arr;
  }, [rTick]);

  const redZonePath = useMemo(() => describeArc(0, 0, rTick + 2, 0, 40), [rTick]);

  const needleLength = Math.max(12, rTick - 6);
  const needleWidth = isHeroMain ? 3 : 2;
  const hubR = isHeroMain ? 7 : 5;

  const content = (
    <g
      transform={`translate(${cx} ${cy})`}
      className={`${standalone ? '' : 'ml-fade'} ${className}`.trim()}
      style={standalone ? undefined : { animationDelay: fadeDelay }}
    >
      <circle r={R} fill="var(--c-ground)" stroke="var(--c-steel)" strokeWidth={1} />
      <circle r={R - 6} fill="var(--c-ground)" stroke="var(--c-copper)" strokeWidth={2} />
      <circle r={R - 16} fill="none" stroke="var(--c-steel)" strokeWidth={1} />

      {ticks.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={t.danger ? 'var(--c-safety)' : 'var(--c-brass)'}
          strokeWidth={t.major ? 2 : 1}
          strokeLinecap="round"
          opacity={t.danger ? 0.95 : t.major ? 0.9 : 0.5}
        />
      ))}

      <path
        d={redZonePath}
        fill="none"
        stroke="var(--c-safety)"
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.9}
      />

      {isHeroMain ? (
        <>
          <text
            x={0}
            y={-(R * 0.11)}
            textAnchor="middle"
            fill="var(--c-ink)"
            style={{
              fontFamily: 'var(--ml-mono)',
              fontSize: `${Math.round(R * 0.39)}px`,
              letterSpacing: '1px',
              fontWeight: 500,
            }}
          >
            {liveValue ?? 38}
          </text>
          <text
            x={0}
            y={R * 0.34}
            textAnchor="middle"
            fill="var(--c-ink)"
            style={{
              fontFamily: 'var(--ml-mono)',
              fontSize: `${Math.max(9, Math.round(R * 0.127))}px`,
              letterSpacing: '2.5px',
            }}
          >
            {label}
          </text>
          <text
            x={0}
            y={R * 0.52}
            textAnchor="middle"
            fill="var(--c-brass)"
            style={{
              fontFamily: 'var(--ml-mono)',
              fontSize: `${Math.max(8, Math.round(R * 0.118))}px`,
              letterSpacing: '2.5px',
            }}
          >
            {unit}
          </text>
        </>
      ) : (
        <>
          <text
            x={0}
            y={R * 0.34}
            textAnchor="middle"
            fill="var(--c-ink)"
            style={{
              fontFamily: 'var(--ml-mono)',
              fontSize: R >= 70 ? '11px' : '8.5px',
              letterSpacing: '2px',
            }}
          >
            {label}
          </text>
          <text
            x={0}
            y={R * 0.34 + (R >= 70 ? 15 : 12)}
            textAnchor="middle"
            fill="var(--c-brass)"
            style={{
              fontFamily: 'var(--ml-mono)',
              fontSize: R >= 70 ? '10px' : '8px',
              letterSpacing: '2px',
            }}
          >
            {unit}
          </text>
        </>
      )}

      <g transform={`rotate(${needleAngleDeg.toFixed(2)})`}>
        <line
          x1={0}
          y1={10}
          x2={0}
          y2={-needleLength}
          stroke="var(--c-safety)"
          strokeWidth={needleWidth}
          strokeLinecap="round"
          style={{ filter: 'drop-shadow(0 0 6px #FF5A1F)' }}
        />
      </g>
      <circle r={hubR} fill="var(--c-brass)" />
    </g>
  );

  if (standalone) {
    const dim = size ?? R * 2 + 16;
    return (
      <svg
        width={dim}
        height={dim}
        viewBox={`0 0 ${dim} ${dim}`}
        aria-hidden="true"
      >
        {content}
      </svg>
    );
  }

  return content;
};
