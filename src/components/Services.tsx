import React, { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import { TRADE_SERVICES } from '../data/siteData';
import { useReducedMotion } from '../hooks/useReveal';

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (v) => setProgress(v));
  }, [scrollYProgress]);

  const total = TRADE_SERVICES.length;

  return (
    <section id="services" ref={sectionRef} className="mls-section">
      <div className="mls-sticky">
        <div className="mls-header">
          <div>
            <p className="ml-eyebrow">02 — WHAT WE FIX</p>
            <h2 className="ml-h2">SIX TRADES. ONE TRUCK.</h2>
          </div>
          <div className="mls-hint">SCROLL · 6 TRADES</div>
        </div>

        <div className="mls-stage">
          <div className="mls-deck">
            {TRADE_SERVICES.map((service, k) => {
              // Card k enters from y=1035 to 0 as p goes from (k-1)/5 to k/5
              let translateY = 0;
              let scale = 1;
              let draw = 1;

              if (!reduced) {
                if (k > 0) {
                  const start = (k - 1) / (total - 1);
                  const end = k / (total - 1);
                  const local = Math.max(0, Math.min(1, (progress - start) / (end - start)));
                  translateY = (1 - local) * 1035;
                  draw = local > 0.35 ? 1 : 0;
                }

                // Older cards scale down by 0.045 per covering card, clamped at 0.86
                const activePos = progress * (total - 1);
                const coveredBy = Math.max(0, activePos - k);
                scale = Math.max(0.86, 1 - coveredBy * 0.045);
              }

              return (
                <article
                  key={service.n}
                  className="mls-card"
                  style={
                    {
                      zIndex: k + 1,
                      transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
                      '--draw': draw,
                    } as React.CSSProperties
                  }
                >
                  <div className="mls-card-grid" aria-hidden="true" />

                  <svg
                    className="mls-icon"
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                  >
                    {service.iconPaths.map((d, pIdx) => (
                      <path
                        key={pIdx}
                        d={d}
                        pathLength={1}
                        style={{ transitionDelay: `${pIdx * 0.05}s` }}
                      />
                    ))}
                  </svg>

                  <div className="mls-body">
                    <div className="mls-num">{service.n}</div>
                    <h3 className="mls-title">{service.title}</h3>
                    <p className="mls-text">{service.text}</p>
                  </div>

                  <div className="mls-price-col">
                    <div className="mls-price-label">REPAIRS</div>
                    <div className="mls-price">{service.price}</div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
