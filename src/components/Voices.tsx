import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { REVIEW_TICKETS } from '../data/siteData';
import { useReducedMotion, useReveal } from '../hooks/useReveal';

export const Voices: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [maxDrag, setMaxDrag] = useState(0);

  const reduced = useReducedMotion();
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const scrollDrift = useTransform(scrollYProgress, [0, 1], [18, -26]);

  useEffect(() => {
    const updateBounds = () => {
      const vp = viewportRef.current;
      const tr = trackRef.current;
      if (!vp || !tr) return;
      const overflow = tr.scrollWidth - vp.clientWidth;
      setMaxDrag(Math.max(0, overflow));
    };
    updateBounds();
    const ro = new ResizeObserver(updateBounds);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="voices" ref={sectionRef} className="mlv-section">
      <div
        ref={revealRef}
        className={`ml-inner mlv-head ml-reveal ${visible ? 'is-visible' : ''}`}
      >
        <div>
          <p className="ml-eyebrow">07 — VOICES</p>
          <h2 className="ml-h2">WHAT THE TICKETS SAY.</h2>
        </div>
        <div className="mlv-hint">DRAG · 5 TICKETS</div>
      </div>

      <div ref={viewportRef} className="mlv-viewport">
        <motion.div
          style={reduced ? undefined : { x: scrollDrift }}
        >
          <motion.div
            ref={trackRef}
            className="mlv-track"
            drag="x"
            dragConstraints={{ left: -maxDrag, right: 0 }}
            dragElastic={0.08}
            whileTap={{ cursor: 'grabbing' }}
          >
            {REVIEW_TICKETS.map((ticket, idx) => (
              <article
                key={ticket.id}
                className="mlv-card"
                style={{
                  transform: `rotate(${idx % 2 === 0 ? '-0.8deg' : '0.8deg'})`,
                }}
              >
                <div className="mlv-top">
                  <span>{ticket.id}</span>
                  <span className="mlv-cat">{ticket.cat}</span>
                </div>

                <p className="mlv-quote">{ticket.quote}</p>

                <div className="mlv-foot">
                  <div>
                    <div className="mlv-name">{ticket.name}</div>
                    <div className="mlv-area">{ticket.area}</div>
                  </div>
                  <div className="mlv-stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                </div>

                <div className="mlv-verified" aria-hidden="true">
                  VERIFIED JOB
                </div>
              </article>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
