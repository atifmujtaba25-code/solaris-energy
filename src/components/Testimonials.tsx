'use client';
// ============================================================
//  SOLARIS ENERGY — Testimonials.tsx
//  Paste this file at: src/components/Testimonials.tsx
// ============================================================

import React, { useState, useEffect, useCallback, useRef } from 'react';

const SLIDES = [
  { initial: 'A', name: 'Asim Rehman',    location: 'DHA Lahore',      system: '15kW Residential', saving: 'Rs 42k', size: '15kW', roi: '3.5yr', quote: "Solaris Energy completely changed our electricity situation. Our Rs 45,000 monthly bill is now under Rs 3,000. The team was professional, fast, and handled all the LESCO paperwork themselves." },
  { initial: 'T', name: 'Tariq Mehmood',  location: 'Factory Owner',   system: '500kW Commercial', saving: 'Rs 1.2M', size: '500kW', roi: '3yr',  quote: "Best investment we made for our factory. 500kW system installed in just 4 days. Production costs down by 35%. These guys know their business inside out." },
  { initial: 'S', name: 'Sana Ahmed',     location: 'Karachi',         system: '8kW Residential',  saving: 'Rs 22k', size: '8kW',  roi: '4yr',  quote: "From quote to installation in under 2 weeks. Real-time monitoring app is brilliant — I can see live generation on my phone. Highly recommended!" },
  { initial: 'B', name: 'Bilal Khan',     location: 'Islamabad',       system: '12kW Residential', saving: 'Rs 28k', size: '12kW', roi: '3.8yr', quote: "After comparing 5 companies, Solaris gave the best price with tier-1 panels. 2 years later, system performing perfectly. After-sales support has been excellent." },
  { initial: 'H', name: 'Hira Malik',     location: 'Gulberg Lahore',  system: '20kW Residential', saving: 'Rs 48k', size: '20kW', roi: '3.2yr', quote: "Net metering approval took 3 weeks — Solaris handled everything. Now I earn credits from WAPDA every month. Truly a game-changing investment." },
  { initial: 'K', name: 'Dr. Khalid Iqbal', location: 'Hospital Director', system: '100kW Commercial', saving: 'Rs 250k', size: '100kW', roi: '3.5yr', quote: "Hospital's electricity bill was killing us. 100kW Solaris system has been a lifesaver. Professional team, quality equipment, zero issues in 18 months." },
];

const getPerView = () => {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth <= 780)  return 1;
  if (window.innerWidth <= 1100) return 2;
  return 3;
};

export default function Testimonials() {
  const [index,    setIndex]   = useState(0);
  const [perView,  setPerView] = useState(3);
  const timerRef               = useRef<ReturnType<typeof setInterval>>();
  const startXRef              = useRef(0);

  const maxIndex = Math.max(0, SLIDES.length - perView);

  const go = useCallback((dir: number) => {
    setIndex(prev => {
      const next = prev + dir;
      if (next < 0)        return maxIndex;
      if (next > maxIndex) return 0;
      return next;
    });
  }, [maxIndex]);

  const restart = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => go(1), 4000);
  }, [go]);

  useEffect(() => {
    setPerView(getPerView());
    const onResize = () => setPerView(getPerView());
    window.addEventListener('resize', onResize, { passive: true });
    restart();
    return () => {
      window.removeEventListener('resize', onResize);
      clearInterval(timerRef.current);
    };
  }, [restart]);

  const safeIndex   = Math.min(index, maxIndex);
  const slideWidth  = 100 / perView;
  const dotCount    = maxIndex + 1;

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div data-aos="fade-up">
          <div className="section-label">Customer Stories</div>
          <h2 className="section-heading">What Our Clients Say</h2>
        </div>

        <div className="testimonial-shell" data-aos="fade-up">
          <div
            className="testimonial-track"
            style={{ transform: `translateX(-${safeIndex * slideWidth}%)` }}
            onTouchStart={e => { startXRef.current = e.touches[0].clientX; }}
            onTouchEnd={e => {
              const diff = startXRef.current - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 45) { go(diff > 0 ? 1 : -1); restart(); }
            }}
          >
            {SLIDES.map((s, i) => (
              <article key={i} className="testimonial-slide">
                <div className="testimonial-card card-dark">
                  <div className="quote-mark">"</div>
                  <div className="stars">★★★★★</div>
                  <blockquote>{s.quote}</blockquote>
                  <div className="author-row">
                    <div className="avatar">{s.initial}</div>
                    <div>
                      <h4>{s.name}</h4>
                      <p>{s.location}</p>
                      <span className="system-label">{s.system}</span>
                    </div>
                  </div>
                  <div className="mini-stats">
                    <div><strong>{s.saving}</strong><span>Saving/mo</span></div>
                    <div><strong>{s.size}</strong><span>System</span></div>
                    <div><strong>{s.roi}</strong><span>ROI</span></div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="slider-controls">
            <button
              className="slider-arrow"
              aria-label="Previous testimonial"
              onClick={() => { go(-1); restart(); }}
            >
              <i className="fa-solid fa-arrow-left" />
            </button>

            <div className="slider-dots">
              {Array.from({ length: dotCount }, (_, i) => (
                <button
                  key={i}
                  className={`slider-dot${i === safeIndex ? ' active' : ''}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => { setIndex(i); restart(); }}
                />
              ))}
            </div>

            <button
              className="slider-arrow"
              aria-label="Next testimonial"
              onClick={() => { go(1); restart(); }}
            >
              <i className="fa-solid fa-arrow-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
