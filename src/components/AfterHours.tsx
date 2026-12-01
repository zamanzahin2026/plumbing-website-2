import React, { useEffect, useState } from 'react';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

const STEAM_PUFFS = [
  { left: '6%', size: 224, dur: '11.4s', delay: '-3.2s' },
  { left: '49%', size: 260, dur: '9.8s', delay: '-6.1s' },
  { left: '54%', size: 198, dur: '12.5s', delay: '-1.8s' },
  { left: '59%', size: 294, dur: '8.7s', delay: '-4.9s' },
  { left: '64%', size: 215, dur: '13.4s', delay: '-7.5s' },
  { left: '69%', size: 276, dur: '10.2s', delay: '-2.4s' },
  { left: '74%', size: 191, dur: '7.9s', delay: '-5.6s' },
  { left: '79%', size: 248, dur: '11.9s', delay: '-0.9s' },
  { left: '84%', size: 299, dur: '9.2s', delay: '-8.3s' },
  { left: '89%', size: 232, dur: '13.8s', delay: '-4.1s' },
];

function getTimeParts(date: Date) {
  const hours24 = date.getHours();
  const isDaytime = hours24 >= 7 && hours24 < 19;
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  const h12 = hours24 % 12 || 12;
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return { h12, mm, ss, ampm, isDaytime };
}

export const AfterHours: React.FC = () => {
  const [now, setNow] = useState(() => new Date());
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>();

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const { h12, mm, ss, ampm, isDaytime } = getTimeParts(now);

  return (
    <section id="after-hours" className="mla2-section">
      <div className="mla2-blue" aria-hidden="true" />
      <div className="mla2-lamp-glow" aria-hidden="true" />
      <div className="mla2-vignette" aria-hidden="true" />

      <svg
        className="mla2-svg"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mla2-cone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFB454" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#FFB454" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="mla2-bulb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFB454" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFB454" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="mla2-lamp-sway">
          <g transform="translate(1066 262)">
            <path d="M0 0 L -560 820 L 560 820 Z" fill="url(#mla2-cone)" />
            <line
              x1={0}
              y1={-12}
              x2={0}
              y2={-420}
              stroke="rgba(237, 231, 218, 0.25)"
              strokeWidth={2}
            />
            <circle cx={0} cy={-4} r={26} fill="url(#mla2-bulb)" />
            <circle cx={0} cy={-6} r={9} fill="#FFE2A8" />
            <path
              d="M-38 -12 Q 0 -44 38 -12 Z"
              fill="#1E2024"
              stroke="rgba(237, 231, 218, 0.45)"
              strokeWidth={1.5}
            />
          </g>
        </g>
      </svg>

      {STEAM_PUFFS.map((puff, idx) => (
        <div
          key={idx}
          className="mla2-steam-puff"
          aria-hidden="true"
          style={
            {
              left: puff.left,
              width: `${puff.size}px`,
              height: `${puff.size}px`,
              '--sdur': puff.dur,
              '--sdel': puff.delay,
            } as React.CSSProperties
          }
        />
      ))}

      <div
        ref={revealRef}
        className={`ml-inner mla2-inner ml-reveal ${visible ? 'is-visible' : ''}`}
      >
        <div className="mla2-clock-wrap">
          <div className="mla2-clock" aria-label={`Local time ${h12}:${mm}:${ss} ${ampm}`}>
            <span>{h12}</span>
            <span className="mla2-colon">:</span>
            <span>{mm}</span>
            <span className="mla2-colon">:</span>
            <span>{ss}</span>
            <span className="mla2-ampm">{ampm}</span>
          </div>
          <div className="mla2-status">
            <span className="mlh-dot" aria-hidden="true" />
            <span>
              {isDaytime
                ? 'OFFICE OPEN · TECHS ON THE ROAD'
                : 'AFTER HOURS · THE LINE IS STILL OPEN'}
            </span>
          </div>
        </div>

        <div>
          <p className="ml-eyebrow">10 — AFTER HOURS</p>
          <h2 className="mla2-h2">YOUR PIPE DOESN&apos;T CARE WHAT TIME IT IS.</h2>
          <p className="mla2-p">
            Burst pipe, dead furnace, no hot water — a licensed tech answers, not a
            machine, and is on the way within the hour.
          </p>

          <a href={PHONE_HREF} className="mla2-cta ml-btn-shine">
            <span className="mla2-cta-label">CALL THE LINE</span>
            <span className="mla2-cta-num">{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
