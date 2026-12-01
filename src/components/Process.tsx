import React, { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import { PROCESS_PANELS } from '../data/siteData';
import { useReducedMotion } from '../hooks/useReveal';

export const Process: React.FC = () => {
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

  if (reduced) {
    return (
      <section id="process" ref={sectionRef} style={{ position: 'relative' }}>
        {PROCESS_PANELS.map((panel, idx) => (
          <div
            key={panel.step}
            className="mlp-panel"
            style={{
              position: 'relative',
              minHeight: '560px',
              paddingBlock: '96px',
              background: panel.panelBg,
              color: panel.textColor,
            }}
          >
            <div
              className="mlp-panel-grid"
              style={{
                backgroundImage: `linear-gradient(${panel.gridColor} 1px, transparent 1px), linear-gradient(90deg, ${panel.gridColor} 1px, transparent 1px)`,
              }}
              aria-hidden="true"
            />
            <div className="mlp-panel-inner">
              {idx === 0 && (
                <div className="mlp-panel-head">
                  <p className="ml-eyebrow">05 — HOW A CALL BECOMES A FIX</p>
                  <h2 className="ml-h2">FOUR MOVES. NO GUESSING.</h2>
                </div>
              )}
              <div className="mlp-panel-row">
                <div>
                  <div className="mlp-step">{panel.step}</div>
                  <div className="mlp-title-row">
                    <svg className="mlp-panel-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d={panel.iconPath} stroke="var(--c-safety)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <h3 className="mlp-panel-title">{panel.title}</h3>
                  </div>
                  <p className="mlp-panel-text">{panel.text}</p>
                </div>
                <div className="mlp-metric-col">
                  <div className="mlp-metric-label">{panel.metricLabel}</div>
                  <div className="mlp-metric-val" style={{ color: panel.metricColor }}>
                    {panel.metric}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section id="process" ref={sectionRef} className="mlp-process">
      <div className="mlp-process-sticky">
        {PROCESS_PANELS.map((panel, idx) => {
          let clipPath = 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)';
          let contentY = 0;

          if (idx > 0) {
            const start = (idx - 1) / 3;
            const end = idx / 3;
            const local = Math.max(0, Math.min(1, (progress - start) / (end - start)));
            // Alternating slanted wipes: panel 2 & 4 right leads upward; panel 3 left leads upward
            const rightLeads = idx % 2 === 1;
            const lStart = rightLeads ? 118 : 100;
            const rStart = rightLeads ? 100 : 118;
            const leftPct = lStart * (1 - local);
            const rightPct = rStart * (1 - local);
            clipPath = `polygon(0 ${leftPct.toFixed(1)}%, 100% ${rightPct.toFixed(1)}%, 100% 100%, 0 100%)`;
            contentY = (1 - local) * 40;
          }

          return (
            <div
              key={panel.step}
              className="mlp-panel"
              style={{
                zIndex: idx + 1,
                background: panel.panelBg,
                color: panel.textColor,
                clipPath,
              }}
            >
              <div
                className="mlp-panel-grid"
                style={{
                  backgroundImage: `linear-gradient(${panel.gridColor} 1px, transparent 1px), linear-gradient(90deg, ${panel.gridColor} 1px, transparent 1px)`,
                }}
                aria-hidden="true"
              />
              <div
                className="mlp-panel-inner"
                style={{
                  transform: `translate3d(0, ${contentY.toFixed(1)}px, 0)`,
                }}
              >
                {idx === 0 && (
                  <div className="mlp-panel-head">
                    <p className="ml-eyebrow">05 — HOW A CALL BECOMES A FIX</p>
                    <h2 className="ml-h2">FOUR MOVES. NO GUESSING.</h2>
                  </div>
                )}

                <div className="mlp-panel-row">
                  <div>
                    <div className="mlp-step">{panel.step}</div>
                    <div className="mlp-title-row">
                      <svg
                        className="mlp-panel-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d={panel.iconPath}
                          stroke="var(--c-safety)"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <h3 className="mlp-panel-title">{panel.title}</h3>
                    </div>
                    <p className="mlp-panel-text">{panel.text}</p>
                  </div>

                  <div className="mlp-metric-col">
                    <div className="mlp-metric-label">{panel.metricLabel}</div>
                    <div
                      className="mlp-metric-val"
                      style={{ color: panel.metricColor }}
                    >
                      {panel.metric}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="mlp-progress-track" aria-hidden="true">
          <div
            className="mlp-progress-fill"
            style={{ transform: `scaleX(${Math.max(0.02, progress).toFixed(4)})` }}
          />
        </div>
      </div>
    </section>
  );
};
