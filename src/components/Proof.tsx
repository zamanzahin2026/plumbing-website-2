import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import { MANIFESTO_TEXT, PROOF_STATS } from '../data/siteData';
import { useReducedMotion } from '../hooks/useReveal';

export const Proof: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const manifestoRef = useRef<HTMLParagraphElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  const words = useMemo(() => MANIFESTO_TEXT.split(' '), []);
  const [litCount, setLitCount] = useState(reduced ? words.length : 1);
  const [curveDraw, setCurveDraw] = useState(reduced ? 1 : 0);
  const [statValues, setStatValues] = useState<number[]>(() =>
    reduced ? PROOF_STATS.map((s) => s.value) : PROOF_STATS.map(() => 0),
  );
  const countedRef = useRef(false);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const { scrollYProgress: manifestoProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 0.72', 'end 0.25'],
  });

  useEffect(() => {
    if (reduced) {
      setCurveDraw(1);
      setLitCount(words.length);
      return;
    }
    const unsubCurve = sectionProgress.on('change', (v) => {
      const p = Math.max(0, Math.min(1, v * 1.45));
      setCurveDraw(p);
    });
    const unsubWords = manifestoProgress.on('change', (v) => {
      const clamped = Math.max(0, Math.min(1, v));
      setLitCount(Math.max(1, Math.round(clamped * words.length)));
    });
    return () => {
      unsubCurve();
      unsubWords();
    };
  }, [sectionProgress, manifestoProgress, words.length, reduced]);

  useEffect(() => {
    if (reduced) {
      setStatValues(PROOF_STATS.map((s) => s.value));
      return;
    }
    const el = statsRef.current;
    if (!el) return;
    let raf = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !countedRef.current) {
          countedRef.current = true;
          observer.disconnect();
          const start = performance.now();
          const duration = 1800;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setStatValues(PROOF_STATS.map((s) => s.value * eased));
            if (t < 1) {
              raf = requestAnimationFrame(tick);
            }
          };
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section id="proof" ref={sectionRef} className="mlpr-section">
      <svg
        className="mlpr-curve"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-20 620 C 200 620 260 200 520 200 S 820 700 1080 640 S 1300 120 1480 180"
          fill="none"
          stroke="var(--c-copper)"
          strokeWidth={2}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - curveDraw}
        />
      </svg>

      <div className="ml-inner mlpr-inner">
        <p className="ml-eyebrow">06 — WHY PEOPLE CALL US TWICE</p>

        <p ref={manifestoRef} className="mlpr-manifesto">
          {words.map((word, idx) => (
            <span
              key={idx}
              className={`mlpr-word ${idx < litCount ? 'is-lit' : ''}`}
            >
              {word}
            </span>
          ))}
        </p>

        <div ref={statsRef} className="mlpr-stats">
          {PROOF_STATS.map((stat, idx) => {
            const raw = statValues[idx];
            const formatted =
              stat.decimals > 0
                ? raw.toFixed(stat.decimals)
                : Math.round(raw).toLocaleString('en-US');

            return (
              <div key={stat.unit} className="mlpr-stat">
                <div className="mlpr-stat-top">
                  <span
                    className={`mlpr-stat-num ${stat.isSafety ? 'is-safety' : ''}`}
                  >
                    {formatted}
                  </span>
                  <span className="mlpr-stat-unit">{stat.unit}</span>
                </div>
                <div className="mlpr-stat-cap">{stat.caption}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
