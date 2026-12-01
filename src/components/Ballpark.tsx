import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BALLPARK_HOMES,
  BALLPARK_JOBS,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '../data/siteData';
import { useReducedMotion, useReveal } from '../hooks/useReveal';

const MIN_PRICE = 110;
const MAX_PRICE = 20000;

function formatCurrency(n: number) {
  return `$${Math.round(n).toLocaleString('en-US')}`;
}

function getTodayLabel() {
  try {
    const now = new Date();
    const mon = now.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const day = String(now.getDate()).padStart(2, '0');
    return `${mon} ${day}`;
  } catch {
    return 'DEC 01';
  }
}

export const Ballpark: React.FC = () => {
  const [jobIdx, setJobIdx] = useState(0);
  const [homeIdx, setHomeIdx] = useState(1); // Single family default
  const [stampKey, setStampKey] = useState(0);

  const reduced = useReducedMotion();
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>();

  const job = BALLPARK_JOBS[jobIdx];
  const home = BALLPARK_HOMES[homeIdx];

  const targetLow = Math.round(job.range[0] * home.multiplier);
  const targetHigh = Math.round(job.range[1] * home.multiplier);

  const [displayLow, setDisplayLow] = useState(targetLow);
  const [displayHigh, setDisplayHigh] = useState(targetHigh);
  const prevRef = useRef({ low: targetLow, high: targetHigh });

  useEffect(() => {
    if (reduced) {
      setDisplayLow(targetLow);
      setDisplayHigh(targetHigh);
      prevRef.current = { low: targetLow, high: targetHigh };
      return;
    }

    const fromLow = prevRef.current.low;
    const fromHigh = prevRef.current.high;
    const start = performance.now();
    const duration = 800;
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const curLow = Math.round(fromLow + (targetLow - fromLow) * eased);
      const curHigh = Math.round(fromHigh + (targetHigh - fromHigh) * eased);
      setDisplayLow(curLow);
      setDisplayHigh(curHigh);
      prevRef.current = { low: curLow, high: curHigh };
      if (t < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [targetLow, targetHigh, reduced]);

  const barStyle = useMemo(() => {
    const logMin = Math.log(MIN_PRICE);
    const logMax = Math.log(MAX_PRICE);
    const leftPct =
      ((Math.log(Math.max(MIN_PRICE, targetLow)) - logMin) / (logMax - logMin)) * 100;
    const rightPct =
      ((Math.log(Math.min(MAX_PRICE, targetHigh)) - logMin) / (logMax - logMin)) * 100;
    return {
      left: `${Math.max(0, leftPct).toFixed(2)}%`,
      width: `${Math.max(6, rightPct - leftPct).toFixed(2)}%`,
    };
  }, [targetLow, targetHigh]);

  const estimateNum = `BP-${1000 + jobIdx * 7 + homeIdx * 3}`;
  const todayStr = useMemo(() => getTodayLabel(), []);

  const selectJob = (idx: number) => {
    setJobIdx(idx);
    setStampKey((k) => k + 1);
  };

  const selectHome = (idx: number) => {
    setHomeIdx(idx);
    setStampKey((k) => k + 1);
  };

  return (
    <section id="ballpark" className="mlb-section">
      <div
        ref={revealRef}
        className={`ml-inner mlb-grid ml-reveal ${visible ? 'is-visible' : ''}`}
      >
        <div>
          <p className="ml-eyebrow">03 — THE BALLPARK</p>
          <h2 className="ml-h2">A PRICE BEFORE WE KNOCK.</h2>
          <p className="ml-lead">
            Every job has a typical range. Pick yours and see it now — the written
            quote we hand you on site never goes above the top of it without your OK.
          </p>

          <div className="mlb-group-label" id="ballpark-job-label">
            THE JOB
          </div>
          <div className="mlb-jobs" role="radiogroup" aria-labelledby="ballpark-job-label">
            {BALLPARK_JOBS.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                role="radio"
                aria-checked={idx === jobIdx}
                data-on={idx === jobIdx ? '1' : '0'}
                className="mlb-opt"
                onClick={() => selectJob(idx)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="mlb-group-label" id="ballpark-home-label">
            THE HOME
          </div>
          <div className="mlb-homes" role="radiogroup" aria-labelledby="ballpark-home-label">
            {BALLPARK_HOMES.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                role="radio"
                aria-checked={idx === homeIdx}
                data-on={idx === homeIdx ? '1' : '0'}
                className="mlb-opt"
                onClick={() => selectHome(idx)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mlb-receipt" aria-live="polite">
          <div className="mlb-rec-head">
            <div>
              <div className="mlb-rec-title">BALLPARK · WRITTEN</div>
              <div className="mlb-rec-date">{todayStr} · TRUEFLOW MECHANICAL</div>
            </div>
            <div className="mlb-rec-est">
              <div className="mlb-rec-est-label">EST. Nº</div>
              <div className="mlb-rec-est-num">{estimateNum}</div>
            </div>
          </div>

          <div className="mlb-rec-kicker">JOB</div>
          <div className="mlb-rec-job">
            <span className="mlb-rec-job-name">{job.name}</span>
            <span className="mlb-rec-job-home">· {home.name}</span>
          </div>

          <div className="mlb-rec-kicker">TYPICAL RANGE</div>
          <div className="mlb-rec-range">
            <span className="mlb-rec-low">{formatCurrency(displayLow)}</span>
            <span className="mlb-rec-to">to</span>
            <span className="mlb-rec-high">{formatCurrency(displayHigh)}</span>
          </div>

          <div className="mlb-bar-track" aria-hidden="true">
            <div className="mlb-bar-fill" style={barStyle} />
          </div>

          <div className="mlb-dashed" />

          <p className="mlb-rec-note">
            Ranges cover 8 in 10 jobs we did last year. Parts, permits and
            after-hours rates shown before work starts.
          </p>

          <a href={PHONE_HREF} className="mlb-cta ml-btn-shine">
            <span className="mlb-cta-label">LOCK THIS RANGE</span>
            <span className="mlb-cta-num">{PHONE_DISPLAY}</span>
          </a>

          <div
            key={stampKey}
            className={`mlb-stamp-box ${reduced ? '' : 'mlb-stamp'}`}
            style={reduced ? { transform: 'rotate(-8deg)' } : undefined}
          >
            WRITTEN · NO SURPRISES
          </div>
        </div>
      </div>
    </section>
  );
};
