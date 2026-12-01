import React, { useEffect, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  TRIAGE_SCENARIOS,
} from '../data/siteData';
import { useReducedMotion, useReveal } from '../hooks/useReveal';
import { DialGauge } from './DialGauge';

const SEV_ANGLES: Record<number, number> = {
  1: -75,
  3: 25,
  4: 75,
  5: 120,
};

interface TriageProps {
  onNavigate?: (href: string) => void;
}

export const Triage: React.FC<TriageProps> = ({ onNavigate }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const reduced = useReducedMotion();
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>();

  const scenario = TRIAGE_SCENARIOS[selectedIdx];
  const targetAngle = SEV_ANGLES[scenario.sev] ?? 25;

  const angleMv = useMotionValue(targetAngle);
  const smoothAngle = useSpring(angleMv, { stiffness: 120, damping: 14 });
  const [needleAngle, setNeedleAngle] = useState(targetAngle);

  useEffect(() => {
    if (reduced) {
      setNeedleAngle(targetAngle);
      return;
    }
    angleMv.set(targetAngle);
  }, [targetAngle, angleMv, reduced]);

  useEffect(() => {
    return smoothAngle.on('change', (v) => setNeedleAngle(v));
  }, [smoothAngle]);

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    setBookingConfirmed(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const total = TRIAGE_SCENARIOS.length;
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      next = (selectedIdx + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      next = (selectedIdx - 1 + total) % total;
    }
    if (next >= 0) {
      e.preventDefault();
      handleSelect(next);
      const btns = e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]');
      btns[next]?.focus();
    }
  };

  return (
    <section id="triage" className="mltr-section">
      <div
        ref={revealRef}
        className={`ml-inner mltr-grid ml-reveal ${visible ? 'is-visible' : ''}`}
      >
        <div>
          <p className="ml-eyebrow">01 — THE TRIAGE</p>
          <h2 className="ml-h2">IS IT AN EMERGENCY?</h2>
          <p className="ml-lead">
            Pick what&apos;s happening. We&apos;ll tell you what to do in the next ten
            minutes, how fast we can be there, and whether it can wait until morning.
          </p>

          <div
            className="mltr-options"
            role="radiogroup"
            aria-label="Emergency scenario"
            onKeyDown={handleKeyDown}
          >
            {TRIAGE_SCENARIOS.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.label}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active ? 0 : -1}
                  data-on={active ? '1' : '0'}
                  className="mltr-btn"
                  onClick={() => handleSelect(idx)}
                >
                  <span>{item.label}</span>
                  <span className="mltr-sev">SEV {item.sev}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mltr-panel" aria-live="polite">
          <div className="mltr-top">
            <div className="mltr-gauge-wrap">
              <DialGauge
                standalone
                size={180}
                cx={90}
                cy={90}
                R={80}
                label="SEVERITY"
                unit={`SEV ${scenario.sev}`}
                needleAngleDeg={needleAngle}
              />
              <div className="mltr-badge">{scenario.badge}</div>
            </div>

            <div key={`eta-${selectedIdx}`} className="mltr-swap">
              <div className="mltr-eta-label">WE CAN BE THERE</div>
              <h3 className="mltr-eta">{scenario.eta}</h3>
              <p className="mltr-why">{scenario.why}</p>
            </div>
          </div>

          <div className="mltr-divider" />

          <div key={`next-${selectedIdx}`} className="mltr-swap">
            <div className="mltr-next-label">NEXT 10 MINUTES</div>
            <p className="mltr-next">{scenario.next10}</p>
          </div>

          <a href={PHONE_HREF} className="mltr-cta ml-btn-shine">
            <span className="mltr-cta-label">CALL THE LINE</span>
            <span className="mltr-cta-num">{PHONE_DISPLAY}</span>
          </a>

          {scenario.showBook && (
            <div className="mltr-book-wrap">
              <button
                type="button"
                className="mltr-book"
                onClick={() => {
                  setBookingConfirmed(true);
                  onNavigate?.('#area');
                }}
              >
                {bookingConfirmed
                  ? 'JUMPING TO NEXT OPEN SLOT ↓'
                  : 'BOOK THE NEXT OPEN SLOT'}
              </button>
              <div className="mltr-book-note">
                NOT AN EMERGENCY · BOOK IT, NO AFTER-HOURS FEE
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
