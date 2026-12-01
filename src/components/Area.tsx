import React, { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import {
  MAP_ARTERIALS,
  MAP_BLOCKS,
  ZIP_DIRECTORY,
  ZipDistrict,
} from '../data/siteData';
import { useReducedMotion, useReveal } from '../hooks/useReveal';

export const Area: React.FC = () => {
  const [zipInput, setZipInput] = useState('');
  const [lookup, setLookup] = useState<{
    searched: boolean;
    zip: string;
    match: ZipDistrict | null;
  }>({
    searched: false,
    zip: '',
    match: null,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [draw, setDraw] = useState(reduced ? 1 : 0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'center 0.5'],
  });

  useEffect(() => {
    if (reduced) {
      setDraw(1);
      return;
    }
    return scrollYProgress.on('change', (v) => {
      setDraw(Math.max(0, Math.min(1, v)));
    });
  }, [scrollYProgress, reduced]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = zipInput.trim().slice(0, 5);
    if (!cleaned) return;
    setLookup({
      searched: true,
      zip: cleaned,
      match: ZIP_DIRECTORY[cleaned] ?? null,
    });
  };

  return (
    <section id="area" ref={sectionRef} className="mla-section">
      <div
        ref={revealRef}
        className={`ml-inner mla-grid ml-reveal ${visible ? 'is-visible' : ''}`}
      >
        <div>
          <p className="ml-eyebrow">04 — SERVICE AREA</p>
          <h2 className="ml-h2">IF YOU&apos;RE ON THE MAP, WE&apos;RE ON THE WAY.</h2>
          <p className="ml-lead">
            Twelve districts, two depots, nine trucks tonight. Type your ZIP and see
            the next open slot before you call.
          </p>

          <form className="mla-form" onSubmit={handleSubmit}>
            <label htmlFor="mla-zip-input" className="visually-hidden">
              Enter 5-digit ZIP code
            </label>
            <input
              id="mla-zip-input"
              type="text"
              inputMode="numeric"
              maxLength={5}
              placeholder="Your ZIP"
              className="mla-in"
              value={zipInput}
              onChange={(e) => setZipInput(e.target.value)}
            />
            <button type="submit" className="mla-btn ml-btn-shine">
              CHECK MY ZIP
            </button>
          </form>

          {lookup.searched && (
            <div key={lookup.zip} className="mla-result" aria-live="polite">
              {lookup.match ? (
                <>
                  <div className="mla-res-eyebrow">COVERED · NEXT SLOT</div>
                  <div className="mla-res-slot">{lookup.match.slot}</div>
                  <div className="mla-res-meta">
                    · {lookup.match.district} · {lookup.match.eta}
                  </div>
                </>
              ) : (
                <div className="mla-res-outside">
                  Just outside the map — call, we often stretch.
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mla-map-col">
          <svg
            className="mla-map-svg"
            viewBox="0 0 100 100"
            aria-hidden="true"
            style={{ '--draw': draw } as React.CSSProperties}
          >
            <rect
              x={0}
              y={0}
              width={100}
              height={100}
              rx={3}
              fill="rgba(44, 48, 55, 0.33)"
              stroke="var(--c-copper)"
              strokeWidth={0.4}
            />

            {MAP_BLOCKS.map(([x, y, w, h], idx) => {
              const highlighted = lookup.match?.blockIndex === idx;
              return (
                <rect
                  key={idx}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx={0.8}
                  fill={highlighted ? 'var(--c-safety)' : 'var(--c-ground)'}
                  stroke="rgba(184, 115, 51, 0.53)"
                  strokeWidth={0.35}
                  className="mla-block"
                  style={{
                    opacity: highlighted ? 0.95 : 0.25 + 0.75 * draw,
                  }}
                />
              );
            })}

            {MAP_ARTERIALS.map((road, idx) => (
              <path
                key={idx}
                d={road.d}
                pathLength={1}
                className="mla-arterial"
              />
            ))}

            {/* 5 live trucks */}
            {!reduced &&
              MAP_ARTERIALS.map((road, idx) => (
                <g
                  key={`truck-${idx}`}
                  className="mla-truck"
                  style={
                    {
                      offsetPath: `path("${road.d}")`,
                      '--dur': road.dur,
                      '--delay': road.delay,
                    } as React.CSSProperties
                  }
                >
                  <rect
                    x={-1.6}
                    y={-1}
                    width={3.2}
                    height={2}
                    rx={0.4}
                    fill="var(--c-safety)"
                  />
                  <circle cx={-1} cy={1.1} r={0.5} fill="var(--c-ground)" />
                  <circle cx={1} cy={1.1} r={0.5} fill="var(--c-ground)" />
                </g>
              ))}

            {/* Depots */}
            <g transform="translate(32 22)">
              <circle r={4} fill="var(--c-brass)" opacity={0.5} className="mla-ping" />
              <circle
                r={2.2}
                fill="var(--c-brass)"
                stroke="var(--c-ground)"
                strokeWidth={0.6}
              />
              <text
                y={6.2}
                textAnchor="middle"
                fill="var(--c-ink)"
                style={{ fontFamily: 'var(--ml-mono)', fontSize: '2.4px', letterSpacing: '0.3px' }}
              >
                DEPOT NORTH
              </text>
            </g>

            <g transform="translate(64 70)">
              <circle r={4} fill="var(--c-brass)" opacity={0.5} className="mla-ping" />
              <circle
                r={2.2}
                fill="var(--c-brass)"
                stroke="var(--c-ground)"
                strokeWidth={0.6}
              />
              <text
                y={6.2}
                textAnchor="middle"
                fill="var(--c-ink)"
                style={{ fontFamily: 'var(--ml-mono)', fontSize: '2.4px', letterSpacing: '0.3px' }}
              >
                DEPOT SOUTH
              </text>
            </g>
          </svg>

          <div className="mla-caption">
            DISTRICTS · ARTERIALS · DEPOTS · TRUCKS LIVE
          </div>
        </div>
      </div>
    </section>
  );
};
