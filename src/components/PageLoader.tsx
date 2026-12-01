import React, { useEffect, useMemo, useState } from 'react';

interface PageLoaderProps {
  onComplete: () => void;
}

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [skip] = useState(() => {
    try {
      return sessionStorage.getItem('ml-loaded') === '1';
    } catch {
      return false;
    }
  });
  const [swept, setSwept] = useState(false);
  const [psi, setPsi] = useState(0);

  const ticks = useMemo(() => {
    const arr: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = [];
    // 270 deg sweep from 135 deg to 405 deg
    for (let deg = 135, i = 0; deg <= 405; deg += 9, i += 1) {
      const major = i % 3 === 0;
      const p1 = polar(100, 100, 78, deg);
      const p2 = polar(100, 100, major ? 66 : 72, deg);
      arr.push({ x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, major });
    }
    return arr;
  }, []);

  const redZone = useMemo(() => {
    const s = polar(100, 100, 80, 345);
    const e = polar(100, 100, 80, 405);
    return `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} A 80 80 0 0 1 ${e.x.toFixed(1)} ${e.y.toFixed(1)}`;
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (skip || reduced) {
      html.classList.add('ml-skip', 'ml-open', 'ml-ready');
      onComplete();
      return;
    }

    const startRaf = requestAnimationFrame(() => {
      setSwept(true);
    });

    // Count up PSI to 65 over ~1.2s
    const startTime = performance.now();
    let countRaf = 0;
    const tickCount = (now: number) => {
      const p = Math.min(1, (now - startTime) / 1150);
      const eased = 1 - Math.pow(1 - p, 3);
      setPsi(Math.round(65 * eased));
      if (p < 1) {
        countRaf = requestAnimationFrame(tickCount);
      }
    };
    countRaf = requestAnimationFrame(tickCount);

    const openTimer = window.setTimeout(() => {
      html.classList.add('ml-open', 'ml-ready');
      try {
        sessionStorage.setItem('ml-loaded', '1');
      } catch {
        // ignore storage errors
      }
      onComplete();
    }, 1650);

    return () => {
      cancelAnimationFrame(startRaf);
      cancelAnimationFrame(countRaf);
      window.clearTimeout(openTimer);
    };
  }, [skip, onComplete]);

  if (skip) return null;

  return (
    <div className="mlld-cover" aria-hidden="true">
      <div className="mlld-col">
        <div className="mlld-label">PRESSURE CHECK</div>
        <svg width="180" height="180" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="rgba(44,48,55,0.25)"
            stroke="var(--c-copper)"
            strokeWidth="2"
          />
          {ticks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke="var(--c-brass)"
              strokeWidth={t.major ? 2 : 1}
              opacity={t.major ? 0.9 : 0.45}
              strokeLinecap="round"
            />
          ))}
          <path
            d={redZone}
            fill="none"
            stroke="var(--c-safety)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <g className={`mlld-nd ${swept ? 'is-swept' : ''}`}>
            <line
              x1="100"
              y1="112"
              x2="100"
              y2="34"
              stroke="var(--c-safety)"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 6px #FF5A1F)' }}
            />
          </g>
          <circle cx="100" cy="100" r="7" fill="var(--c-brass)" />
          <text
            x="100"
            y="148"
            textAnchor="middle"
            fill="var(--c-ink)"
            style={{ fontFamily: 'var(--ml-display)', fontSize: '34px' }}
          >
            {psi}
          </text>
          <text
            x="100"
            y="165"
            textAnchor="middle"
            fill="var(--c-brass)"
            style={{ fontFamily: 'var(--ml-mono)', fontSize: '10px', letterSpacing: '3px' }}
          >
            PSI
          </text>
        </svg>
        <div className="mlld-wordmark">
          <div className="mlld-wordmark-main">TRUEFLOW</div>
          <div className="mlld-wordmark-sub">MECHANICAL</div>
        </div>
        <div className="mlld-status">SYSTEM READY</div>
      </div>
    </div>
  );
};
