import React, { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_LEGAL_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  TRADE_SERVICES,
} from '../data/siteData';
import { useReducedMotion, useReveal } from '../hooks/useReveal';

interface FooterProps {
  onNavigate: (href: string) => void;
  onScrollTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onScrollTop }) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const roadRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { ref: wordmarkRef, visible: wordmarkVisible } = useReveal<HTMLDivElement>(0.15);

  const [curveDraw, setCurveDraw] = useState(reduced ? 1 : 0);
  const [truckX, setTruckX] = useState(0);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start 0.95', 'end end'],
  });

  useEffect(() => {
    if (reduced) {
      setCurveDraw(1);
      return;
    }
    return scrollYProgress.on('change', (v) => {
      const c = Math.max(0, Math.min(1, v * 1.8));
      setCurveDraw(c);
      const roadW = roadRef.current?.clientWidth ?? 1248;
      setTruckX(Math.max(0, Math.min(1, v)) * Math.max(0, roadW - 44));
    });
  }, [scrollYProgress, reduced]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer id="footer" ref={footerRef} className="mlf-footer">
      <svg
        className="mlf-curve-svg"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-20 150 C 220 150 300 40 560 40 S 900 170 1140 150 S 1360 30 1480 60"
          fill="none"
          stroke="var(--c-copper)"
          strokeWidth={2}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - curveDraw}
        />
      </svg>

      <div className="ml-inner">
        <div className="mlf-main">
          <div>
            <h2 className="mlf-h2">STILL READING? THE LINE IS SHORTER.</h2>

            <a href={PHONE_HREF} className="mlf-cta ml-btn-shine">
              <span className="mla2-cta-label">CALL THE LINE</span>
              <span className="mla2-cta-num">{PHONE_DISPLAY}</span>
            </a>

            <div className="mlf-status">
              <span className="mlf-dot" aria-hidden="true" />
              <span>OFFICE OPEN · TECHS ON THE ROAD</span>
            </div>

            <div className="mlf-addr">
              <div>1180 Ironworks Ave · Atlanta, GA 30318</div>
              <div>LIC #MP-44812 · INSURED · BONDED</div>
            </div>
          </div>

          <div className="mlf-cols">
            <div>
              <h3 className="mlf-col-title">TRADES</h3>
              <ul className="mlf-col-list">
                {TRADE_SERVICES.map((trade) => (
                  <li key={trade.n}>
                    <a
                      href="#services"
                      className="mlf-l"
                      onClick={(e) => handleLink(e, '#services')}
                    >
                      <svg className="mlf-ic" viewBox="0 0 100 100" aria-hidden="true">
                        {trade.iconPaths.map((d, i) => (
                          <path key={i} d={d} pathLength={1} />
                        ))}
                      </svg>
                      <span>{trade.footerLabel}</span>
                      <span className="mlf-arr" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mlf-col-title">COMPANY</h3>
              <ul className="mlf-col-list">
                {FOOTER_COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="mlf-l"
                      onClick={(e) => handleLink(e, link.href)}
                    >
                      <span>{link.label}</span>
                      <span className="mlf-arr" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mlf-col-title">LEGAL</h3>
              <ul className="mlf-col-list">
                {FOOTER_LEGAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="mlf-l"
                      onClick={(e) => handleLink(e, link.href)}
                    >
                      <span>{link.label}</span>
                      <span className="mlf-arr" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mlf-bottom-row">
          <div className="mlf-socials">
            {['INSTAGRAM', 'FACEBOOK', 'GOOGLE'].map((social) => (
              <a
                key={social}
                href="#footer"
                className="mlf-so"
                onClick={(e) => e.preventDefault()}
              >
                {social}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="mlf-valve"
            onClick={onScrollTop}
          >
            <svg
              className="mlf-valve-wheel"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="16" stroke="var(--c-brass)" strokeWidth="2" />
              <path
                d="M20 4v10M20 26v10M4 20h10M26 20h10M8.7 8.7l7 7M24.3 24.3l7 7M31.3 8.7l-7 7M15.7 24.3l-7 7"
                stroke="var(--c-brass)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="20" cy="20" r="4" fill="var(--c-brass)" />
            </svg>
            <span>BACK TO THE TOP</span>
          </button>
        </div>

        <div ref={roadRef} className="mlf-road" aria-hidden="true">
          <div
            className="mlf-truck-wrap"
            style={{
              transform: `translateX(${(reduced ? 320 : truckX).toFixed(1)}px)`,
            }}
          >
            <svg width="42" height="22" viewBox="0 0 42 22" fill="none">
              <rect x="2" y="4" width="23" height="13" rx="2" fill="var(--c-copper)" />
              <path
                d="M25 8 H34 L39 12.5 V17 H25 Z"
                fill="var(--c-safety)"
              />
              <rect x="27.5" y="9.5" width="6" height="3.5" rx="0.5" fill="var(--c-ground)" />
              <circle cx="9.5" cy="18" r="3" fill="var(--c-ground)" stroke="var(--c-ink)" strokeWidth="1.4" />
              <circle cx="32.5" cy="18" r="3" fill="var(--c-ground)" stroke="var(--c-ink)" strokeWidth="1.4" />
            </svg>
          </div>
        </div>

        <div
          ref={wordmarkRef}
          className={`mlf-wordmark-wrap ml-reveal ${wordmarkVisible ? 'is-visible' : ''}`}
          style={{ transform: wordmarkVisible ? 'none' : 'translateY(60px)' }}
        >
          <div className="mlf-wordmark" aria-hidden="true">
            TRUEFLOW
          </div>
          <div className="mlf-wordmark-sub">MECHANICAL</div>
        </div>

        <div className="mlf-legal">© 2026 TrueFlow Mechanical</div>
      </div>
    </footer>
  );
};
