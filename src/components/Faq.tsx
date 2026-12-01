import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

export const Faq: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="faq" className="mlf-faq-section">
      <div
        ref={revealRef}
        className={`ml-inner ml-reveal ${visible ? 'is-visible' : ''}`}
      >
        <p className="ml-eyebrow">09 — THE LOG</p>
        <h2 className="ml-h2">ASKED ON EVERY CALL.</h2>

        <div className="mlf-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.n}
                className="mlf-row"
                data-open={isOpen ? '1' : '0'}
              >
                <button
                  type="button"
                  className="mlf-q"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span className="mlf-n">{item.n}</span>
                  <span className="mlf-q-text">{item.q}</span>
                  <span className="mlf-plus" aria-hidden="true">
                    +
                  </span>
                </button>

                <div id={panelId} className="mlf-a">
                  <div>
                    <div className="mlf-a-inner">
                      <p className="mlf-a-text">{item.a}</p>
                      <div className="mlf-line" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
