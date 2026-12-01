import React from 'react';
import { TICKER_ITEMS } from '../data/siteData';

export const Ticker: React.FC = () => {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="mlt-wrap" aria-label="Service credentials marquee">
      <div className="mlt-row">
        {repeated.map((item, idx) => (
          <span key={idx} className="mlt-item">
            <span>{item}</span>
            <span className="mlt-dot" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
};
