import React, { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import { PHONE_DISPLAY, PHONE_HREF, PLAN_TIERS } from '../data/siteData';
import { useReducedMotion, useReveal } from '../hooks/useReveal';

export const Plan: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [curtainP, setCurtainP] = useState(reduced ? 1 : 0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.95', 'start 0.05'],
  });

  useEffect(() => {
    if (reduced) {
      setCurtainP(1);
      return;
    }
    return scrollYProgress.on('change', (v) => {
      setCurtainP(Math.max(0, Math.min(1, v)));
    });
  }, [scrollYProgress, reduced]);

  // At 0: left 42%, right 100%; at 1: left 0%, right 0%
  const leftEdge = 42 * (1 - curtainP);
  const rightEdge = 100 * (1 - curtainP);
  const curtainClip = `polygon(0 0, 100% 0, 100% ${rightEdge.toFixed(1)}%, 0 ${leftEdge.toFixed(1)}%)`;

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = (xPct - 50) / 50; // -1..1
    const ny = (yPct - 50) / 50; // -1..1
    card.style.setProperty('--gx', `${xPct.toFixed(1)}%`);
    card.style.setProperty('--gy', `${yPct.toFixed(1)}%`);
    card.style.setProperty('--rx', `${(-ny * 4).toFixed(2)}deg`);
    card.style.setProperty('--ry', `${(nx * 4).toFixed(2)}deg`);
  };

  const handleCardLeave = (e: React.PointerEvent<HTMLElement>) => {
    const card = e.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="plan" ref={sectionRef} className="mlp-section">
      {!reduced && curtainP < 0.995 && (
        <div
          className="mlp-curtain"
          style={{ clipPath: curtainClip }}
          aria-hidden="true"
        />
      )}

      <div
        ref={revealRef}
        className={`ml-inner ml-reveal ${visible ? 'is-visible' : ''}`}
      >
        <p className="ml-eyebrow">08 — THE PRESSURE PLAN</p>
        <h2 className="ml-h2">NEVER MEET US AT 2AM AGAIN.</h2>
        <p className="ml-lead">
          A yearly plan that keeps the furnace, the AC and the water heater from ever
          making the call for you. Cancel any time, priority line for life of the
          plan.
        </p>

        <div className="mlp-cards">
          {PLAN_TIERS.map((tier) => (
            <article
              key={tier.tag}
              className={`mlp-card ${tier.featured ? 'is-featured' : ''}`}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
            >
              <div>
                <div className="mlp-card-top">
                  <span className="mlp-tag">{tier.tag}</span>
                  {tier.badge && <span className="mlp-badge">{tier.badge}</span>}
                </div>

                <div className="mlp-price-row">
                  <div className="mlp-price-val">
                    <span className="mlp-price">{tier.price}</span>
                    <span className="mlp-per">/ mo</span>
                  </div>

                  {tier.featured && (
                    <svg
                      width="70"
                      height="44"
                      viewBox="0 0 70 44"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 40 A29 29 0 0 1 64 40"
                        fill="none"
                        stroke="var(--c-brass)"
                        strokeWidth={2}
                        strokeLinecap="round"
                      />
                      <path
                        d="M50 18 A29 29 0 0 1 64 40"
                        fill="none"
                        stroke="var(--c-safety)"
                        strokeWidth={3}
                        strokeLinecap="round"
                      />
                      <g className="mlp-needle">
                        <line
                          x1={35}
                          y1={40}
                          x2={35}
                          y2={14}
                          stroke="var(--c-safety)"
                          strokeWidth={2}
                          strokeLinecap="round"
                        />
                      </g>
                      <circle cx={35} cy={40} r={3.5} fill="var(--c-brass)" />
                    </svg>
                  )}
                </div>

                <ul className="mlp-list">
                  {tier.items.map((item) => (
                    <li key={item}>
                      <span className="mlp-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={PHONE_HREF}
                className={`mlp-cta ${tier.featured ? 'ml-btn-shine' : ''}`}
              >
                <span className="mlp-cta-label">JOIN BY PHONE</span>
                <span className="mlp-cta-num">{PHONE_DISPLAY}</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
