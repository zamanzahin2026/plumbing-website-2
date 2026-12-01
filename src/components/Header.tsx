import React, { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, PHONE_ICON_PATH } from '../data/siteData';

interface HeaderProps {
  onNavigate: (href: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (y > 120 && y > lastY.current + 4) {
        setHidden(true);
      } else if (y < lastY.current - 4 || y <= 120) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('ml-menu-open', menuOpen);
    return () => {
      document.documentElement.classList.remove('ml-menu-open');
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`mlh-header ${hidden && !menuOpen ? 'is-hidden' : ''} ${scrolled ? 'is-scrolled' : ''}`}
      >
        <a
          href="#hero"
          className="mlh-logo"
          onClick={(e) => handleLinkClick(e, '#hero')}
          aria-label="TrueFlow Mechanical — back to top"
        >
          <span className="mlh-logo-main">TRUEFLOW</span>
          <span className="mlh-logo-sub">MECHANICAL</span>
        </a>

        <nav className="mlh-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mlh-link"
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mlh-right">
          <div className="mlh-status">
            <span className="mlh-dot" aria-hidden="true" />
            <span>LINE OPEN</span>
          </div>

          <a href={PHONE_HREF} className="mlh-cta">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d={PHONE_ICON_PATH}
                stroke="#0A0B0D"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="mlh-cta-call">CALL</span>
            <span className="mlh-cta-num">{PHONE_DISPLAY}</span>
          </a>

          <button
            type="button"
            className="mlh-burger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span
              style={
                menuOpen
                  ? { transform: 'translateY(3.25px) rotate(45deg)' }
                  : undefined
              }
            />
            <span
              style={
                menuOpen
                  ? { transform: 'translateY(-3.25px) rotate(-45deg)' }
                  : undefined
              }
            />
          </button>
        </div>
      </header>

      <div className={`mlh-mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="mlh-mobile-links" aria-label="Mobile">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              className="mlh-mobile-link"
              tabIndex={menuOpen ? 0 : -1}
              style={{ transitionDelay: menuOpen ? `${idx * 0.05}s` : '0s' }}
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div>
          <a
            href={PHONE_HREF}
            className="mlh-cta"
            tabIndex={menuOpen ? 0 : -1}
            style={{ width: '100%', justifyContent: 'space-between', padding: '16px 20px' }}
          >
            <span className="mlh-cta-call">24/7 DISPATCH</span>
            <span className="mlh-cta-num">{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </>
  );
};
