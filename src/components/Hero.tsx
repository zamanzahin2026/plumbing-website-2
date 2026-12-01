import React, { useEffect, useRef, useState } from 'react';
import { useMotionValue, useScroll, useSpring } from 'framer-motion';
import { PHONE_DISPLAY, PHONE_HREF, PHONE_ICON_PATH } from '../data/siteData';
import { useMagnetic } from '../hooks/useMagnetic';
import { useReducedMotion } from '../hooks/useReveal';
import { DialGauge } from './DialGauge';

const PIPE_PATHS = [
  'M-20 60 H 700 Q 760 60 760 120 V 330 Q 760 380 810 380 H 860',
  'M 860 380 H 1000 Q 1060 380 1060 320 V 220',
  'M 1060 220 V 60 Q 1060 20 1100 20 H 1480',
  'M 860 380 V 560 Q 860 600 900 600 H 1240 Q 1300 600 1300 540 V 470',
  'M 1240 470 V 250',
  'M 1300 540 V 700 Q 1300 760 1360 760 H 1480',
  'M 810 380 V 740 Q 810 790 860 790 H 1480',
  'M-20 760 H 560 Q 610 760 610 810 V 840',
];

const DROPLET_DURATIONS = ['5s', '6.3s', '7.6s', '8.9s', '10.2s', '11.5s'];

const JOINTS: [number, number][] = [
  [760, 120],
  [760, 330],
  [1060, 320],
  [1060, 220],
  [860, 380],
  [860, 560],
  [1300, 540],
  [810, 740],
  [610, 760],
];

const VALVES = [
  { x: 680, y: 60, scale: 1.2, dir: 1 },
  { x: 1240, y: 360, scale: 1.1, dir: -1 },
  { x: 560, y: 760, scale: 1.0, dir: 1 },
];

interface HeroProps {
  onNavigate: (href: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();

  const targetPsi = useMotionValue(38);
  const smoothPsi = useSpring(targetPsi, { stiffness: 90, damping: 18 });

  const [psi, setPsi] = useState(38);
  const [jitter, setJitter] = useState<[number, number, number, number]>([0, 0, 0, 0]);
  const [valveIdleDeg, setValveIdleDeg] = useState(0);
  const scrollPxRef = useRef(0);

  const primaryMag = useMagnetic<HTMLAnchorElement>();
  const ghostMag = useMagnetic<HTMLAnchorElement>();

  useEffect(() => {
    // Measured curve: 38 at 0, ~44 at 200, ~88 at 400, 114 at ~700
    const updateFromScroll = (y: number) => {
      scrollPxRef.current = y;
      const t = Math.max(0, Math.min(1, y / 700));
      const curved = Math.pow(t, 1.45);
      const val = 38 + (114 - 38) * curved;
      targetPsi.set(val);
    };
    updateFromScroll(window.scrollY);
    return scrollY.on('change', updateFromScroll);
  }, [scrollY, targetPsi]);

  useEffect(() => {
    return smoothPsi.on('change', (v) => setPsi(v));
  }, [smoothPsi]);

  useEffect(() => {
    if (reduced) return;
    let rafId = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now * 0.001;
      setValveIdleDeg((d) => (d + dt * 68) % 36000);
      setJitter([
        Math.sin(t * 7.8) * 1.1 + Math.cos(t * 4.3) * 0.4,
        Math.sin(t * 6.5 + 1.2) * 1.2 + Math.cos(t * 3.7) * 0.3,
        Math.sin(t * 7.1 + 2.4) * 1.1 + Math.cos(t * 4.9) * 0.4,
        Math.sin(t * 8.2 + 3.6) * 1.2 + Math.cos(t * 3.9) * 0.3,
      ]);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [reduced]);

  const progress = Math.max(0, Math.min(1, (psi - 38) / (114 - 38)));
  const mainAngle = 2.14 * psi - 170 + jitter[0];
  const supplyAngle = 65 + progress * 55 + jitter[1];
  const returnAngle = -30 + progress * 64 + jitter[2];
  const flowAngle = -17 + progress * 58 + jitter[3];

  const scrollBonus = scrollPxRef.current * 0.3;

  return (
    <section id="hero" className="ml-hero">
      <div className="ml-hero-grid" aria-hidden="true" />

      <svg
        className="ml-hero-svg"
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <filter id="ml-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Layer A & B: pipe glow + copper outline */}
        {PIPE_PATHS.map((d, i) => (
          <g key={`ab-${i}`}>
            <path
              d={d}
              fill="none"
              stroke="var(--c-copper)"
              strokeWidth={10}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.16}
              className="ml-fade"
              style={{ animationDelay: `${0.2 + i * 0.12}s` }}
            />
            <path
              d={d}
              fill="none"
              stroke="var(--c-copper)"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ml-draw"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          </g>
        ))}

        {/* Layer C: flowing brass dashes + safety orange droplets */}
        <g className="ml-in">
          {PIPE_PATHS.map((d, i) => (
            <path
              key={`c-${i}`}
              d={d}
              fill="none"
              stroke="var(--c-brass)"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDashoffset={i * 9}
              filter="url(#ml-glow)"
              className="ml-flow"
              style={{ animationDelay: `${-(i * 0.37)}s` }}
            />
          ))}

          {!reduced &&
            PIPE_PATHS.slice(0, 6).map((d, i) => (
              <circle
                key={`drop-${i}`}
                r={3.5}
                fill="var(--c-safety)"
                filter="url(#ml-glow)"
              >
                <animateMotion
                  dur={DROPLET_DURATIONS[i]}
                  repeatCount="indefinite"
                  path={d}
                />
              </circle>
            ))}
        </g>

        {/* Joints */}
        {JOINTS.map(([x, y], i) => (
          <g
            key={`joint-${i}`}
            className="ml-fade"
            style={{ animationDelay: `${0.8 + i * 0.05}s` }}
          >
            <circle
              cx={x}
              cy={y}
              r={7}
              fill="var(--c-ground)"
              stroke="var(--c-copper)"
              strokeWidth={2}
            />
            <circle
              cx={x}
              cy={y}
              r={2}
              fill="var(--c-brass)"
              className="ml-pulse"
            />
          </g>
        ))}

        {/* Gate valves */}
        {VALVES.map((v, i) => {
          const rot = (valveIdleDeg + scrollBonus) * v.dir;
          return (
            <g
              key={`valve-${i}`}
              transform={`translate(${v.x} ${v.y}) scale(${v.scale})`}
              className="ml-fade"
              style={{ animationDelay: '0.9s' }}
            >
              <rect
                x={-15.5}
                y={-7.5}
                width={31}
                height={15}
                rx={2.6}
                fill="var(--c-ground)"
                stroke="var(--c-copper)"
                strokeWidth={2}
              />
              <g transform={`rotate(${rot.toFixed(1)})`}>
                <circle
                  r={13}
                  fill="none"
                  stroke="var(--c-brass)"
                  strokeWidth={2}
                />
                <line x1={-13} y1={0} x2={13} y2={0} stroke="var(--c-brass)" strokeWidth={1.6} />
                <line
                  x1={-6.5}
                  y1={-11.26}
                  x2={6.5}
                  y2={11.26}
                  stroke="var(--c-brass)"
                  strokeWidth={1.6}
                />
                <line
                  x1={6.5}
                  y1={-11.26}
                  x2={-6.5}
                  y2={11.26}
                  stroke="var(--c-brass)"
                  strokeWidth={1.6}
                />
              </g>
            </g>
          );
        })}

        {/* Gauges */}
        <DialGauge
          cx={1036}
          cy={243}
          R={62}
          label="SUPPLY"
          unit="PSI"
          needleAngleDeg={supplyAngle}
          fadeDelay="0.95s"
          className="ml-hero-small-gauge"
        />
        <DialGauge
          cx={1238}
          cy={502}
          R={54}
          label="RETURN"
          unit="PSI"
          needleAngleDeg={returnAngle}
          fadeDelay="1.05s"
          className="ml-hero-small-gauge"
        />
        <DialGauge
          cx={864}
          cy={567}
          R={46}
          label="FLOW"
          unit="GPM"
          needleAngleDeg={flowAngle}
          fadeDelay="1.15s"
          className="ml-hero-small-gauge"
        />
        <DialGauge
          cx={1160}
          cy={660}
          R={102}
          label="SYSTEM"
          unit="PSI"
          needleAngleDeg={mainAngle}
          liveValue={Math.round(psi)}
          fadeDelay="1.0s"
          isHeroMain
          className="ml-hero-desktop-gauge"
        />

        <text x={1160} y={782} textAnchor="middle" className="ml-scroll-hint ml-in ml-hero-desktop-gauge">
          SCROLL · SYSTEM PRESSURE ↓
        </text>
      </svg>

      <div className="ml-hero-mobile-gauge" aria-hidden="true">
        <DialGauge
          standalone
          size={136}
          cx={68}
          cy={68}
          R={62}
          label="SYSTEM"
          unit="PSI"
          needleAngleDeg={mainAngle}
          liveValue={Math.round(psi)}
          isHeroMain
        />
      </div>

      <div className="ml-hero-scrim" aria-hidden="true" />
      <div className="ml-hero-glow" aria-hidden="true" />

      <div className="ml-hero-content">
        <div>
          <div className="ml-hero-eyebrow ml-rise" style={{ animationDelay: '0.2s' }}>
            <span className="ml-hero-dot" aria-hidden="true" />
            <span className="ml-hero-eyebrow-brass">HVAC · PLUMBING · 24/7 EMERGENCY</span>
            <span className="ml-hero-eyebrow-div" aria-hidden="true" />
            <span className="ml-hero-eyebrow-ink">TRUEFLOW MECHANICAL</span>
          </div>

          <h1 className="ml-h1 ml-rise" style={{ animationDelay: '0.4s' }}>
            <span>PRESSURE,</span>
            <span className="ml-accent">RESTORED.</span>
          </h1>

          <p className="ml-hero-p ml-rise" style={{ animationDelay: '0.55s' }}>
            Heating, cooling and plumbing for homes that can&apos;t wait. Licensed techs,
            straight prices, on the way within the hour.
          </p>

          <div className="ml-hero-btns ml-rise" style={{ animationDelay: '0.7s' }}>
            <a
              ref={primaryMag.ref}
              onPointerMove={primaryMag.onPointerMove}
              onPointerLeave={primaryMag.onPointerLeave}
              href={PHONE_HREF}
              className="ml-cta"
            >
              <span className="ml-shine" aria-hidden="true" />
              <svg
                className="ml-bd"
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="98" height="38" rx="6" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="ml-cta-icon-wrap" aria-hidden="true">
                <svg className="ml-hand" viewBox="0 0 24 24" fill="none">
                  <path
                    d={PHONE_ICON_PATH}
                    stroke="#0A0B0D"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="ml-cta-text">
                <span className="ml-cta-label">CALL NOW</span>
                <span className="ml-cta-num">{PHONE_DISPLAY}</span>
              </span>
            </a>

            <a
              ref={ghostMag.ref}
              onPointerMove={ghostMag.onPointerMove}
              onPointerLeave={ghostMag.onPointerLeave}
              href="#ballpark"
              className="ml-ghost"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#ballpark');
              }}
            >
              <span>Get a ballpark</span>
              <span className="ml-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>

        <div className="ml-hero-trust ml-rise" style={{ animationDelay: '0.9s' }}>
          LIC #MP-44812 · INSURED · BONDED · AVG RESPONSE 47 MIN
        </div>
      </div>
    </section>
  );
};
