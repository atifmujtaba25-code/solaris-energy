'use client';
// ============================================================
//  SOLARIS ENERGY — page.tsx (Home Page)
//  Paste this file at: src/app/page.tsx
// ============================================================

import { useEffect, useRef, useState } from 'react';
import Navbar        from '@/components/Navbar';
import ParticleCanvas from '@/components/ParticleCanvas';
import Calculator    from '@/components/Calculator';
import ProjectTabs   from '@/components/ProjectTabs';
import Testimonials  from '@/components/Testimonials';
import Footer        from '@/components/Footer';

/* ── AOS types ── */
declare global {
  interface Window { AOS: { init: (opts: object) => void }; }
}

export default function Home() {
  const [videoOpen,    setVideoOpen]   = useState(false);
  const [backTop,      setBackTop]     = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [aboutActive,  setAboutActive] = useState(false);
  const [processActive, setProcessActive] = useState(false);
  const [gaugeNumber,  setGaugeNumber] = useState(0);
  const aboutRef   = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

  /* ── Init AOS ── */
  useEffect(() => {
    const script    = document.createElement('script');
    script.src      = 'https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js';
    script.onload   = () => window.AOS?.init({ duration: 900, once: true, offset: 80, easing: 'ease-out-cubic' });
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  /* ── Hero text reveal ── */
  useEffect(() => {
    const t = setTimeout(() => setHeroRevealed(true), 400);
    return () => clearTimeout(t);
  }, []);

  /* ── Scroll: back-to-top ── */
  useEffect(() => {
    const onScroll = () => setBackTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── IntersectionObserver: About section ── */
  useEffect(() => {
    const el = aboutRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAboutActive(true);
          animateNumber(17, 1400, setGaugeNumber);
          obs.unobserve(el);
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* ── IntersectionObserver: Process section ── */
  useEffect(() => {
    const el = processRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setProcessActive(true); obs.unobserve(el); }
      },
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* ── Live ticker counter ── */
  const [tickerVal, setTickerVal] = useState(47234);
  useEffect(() => {
    const t = setInterval(() => {
      setTickerVal(prev => prev + Math.floor(Math.random() * 3));
    }, 3000);
    return () => clearInterval(t);
  }, []);

  /* ── Contact form ── */
  const [formSubmitted, setFormSubmitted] = useState(false);
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <>
      <ParticleCanvas />

      <div className="page">
        <Navbar />

        <main>
          {/* ════════════════════════════════════════
              HERO
          ════════════════════════════════════════ */}
          <section className="hero" id="home">
            <div className="container">
              <div className="hero-content">
                <div className="section-label" id="heroTypewriter">
                  Pakistan&apos;s #1 Solar Company
                </div>

                <h1 className="hero-title" aria-label="Power Your World With Solar">
                  <span className={`line${heroRevealed ? ' reveal' : ''}`}>Power Your</span>
                  <span className={`line${heroRevealed ? ' reveal' : ''}`}>World With</span>
                  <span className={`line solar-line yellow-glow-text${heroRevealed ? ' reveal' : ''}`}>Solar.</span>
                </h1>

                <p className="hero-subtext">
                  Advanced solar solutions for homes, businesses, and industries across Pakistan.
                  Save up to 90% on electricity bills with our certified tier-1 solar systems.
                </p>

                <div className="hero-actions">
                  <a className="btn-primary" href="#calculator">
                    Get Free Quote <i className="fa-solid fa-arrow-right" />
                  </a>
                  <button
                    className="btn-outline"
                    onClick={() => setVideoOpen(true)}
                    type="button"
                  >
                    <i className="fa-solid fa-play" /> Watch How It Works
                  </button>
                </div>

                <div className="trust-row">
                  <div className="trust-item"><strong>500+</strong><span>Projects Installed</span></div>
                  <div className="trust-item"><strong>10 Years</strong><span>Warranty</span></div>
                  <div className="trust-item"><strong>98%</strong><span>Customer Satisfaction</span></div>
                </div>
              </div>
            </div>

            {/* Hero graphic — orbiting solar system */}
            <div className="hero-graphic" aria-hidden="true">
              <div className="solar-system">
                <div className="orbit-outer">
                  <i className="orbit-dot d1" /><i className="orbit-dot d2" /><i className="orbit-dot d3" />
                </div>
                <div className="orbit-middle">
                  <i className="orbit-dot d4" /><i className="orbit-dot d5" />
                </div>
                <div className="orbit-inner">
                  <svg className="sun-core" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="20" fill="currentColor" />
                    <g stroke="currentColor" strokeWidth="6" strokeLinecap="round">
                      <line x1="50" y1="4"  x2="50" y2="20" /><line x1="50" y1="80" x2="50" y2="96" />
                      <line x1="4"  y1="50" x2="20" y2="50" /><line x1="80" y1="50" x2="96" y2="50" />
                      <line x1="18" y1="18" x2="30" y2="30" /><line x1="70" y1="70" x2="82" y2="82" />
                      <line x1="82" y1="18" x2="70" y2="30" /><line x1="30" y1="70" x2="18" y2="82" />
                    </g>
                  </svg>
                </div>
              </div>
              <div className="floating-stat card-dark stat-one stat-yellow">
                <strong>⚡ 24.7 kWh</strong><span>Today&apos;s Generation</span>
              </div>
              <div className="floating-stat card-dark stat-two stat-green">
                <strong>💰 Rs 12,400</strong><span>Monthly Savings</span>
              </div>
              <div className="floating-stat card-dark stat-three stat-cyan">
                <strong>🌿 2.4 Tons</strong><span>CO₂ Offset</span>
              </div>
            </div>

            <div className="scroll-indicator" aria-hidden="true">
              <span>SCROLL</span>
              <i className="fa-solid fa-arrow-down scroll-arrow" />
            </div>
          </section>

          {/* ════════════════════════════════════════
              STATS
          ════════════════════════════════════════ */}
          <section className="stats-impact" aria-label="Solaris Energy impact statistics">
            <div className="container">
              <div className="stats-grid">
                {[
                  { count: '500', suffix: '+',   label: 'Projects Installed'  },
                  { count: '50',  suffix: 'MW+',  label: 'Power Generated'     },
                  { count: '90',  suffix: '%',    label: 'Avg Bill Reduction'  },
                  { count: '1000',suffix: '+',   label: 'Happy Customers'     },
                ].map((s, i) => (
                  <div key={i} className="impact-stat">
                    <div className="num-wrap">
                      <span className="count yellow-glow-text">{s.count}</span>
                      <span className="suffix">{s.suffix}</span>
                    </div>
                    <div className="label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════
              SOLUTIONS
          ════════════════════════════════════════ */}
          <section className="solutions-section" id="solutions">
            <div className="container">
              <div className="stage-header" data-aos="fade-up">
                <div className="section-label" style={{ justifyContent: 'center' }}>What We Offer</div>
                <h2 className="section-heading">
                  Solar Solutions<br /><span className="glow-text">For Every Need</span>
                </h2>
                <p>From 3kW residential to 1MW industrial — we design, supply, install, and maintain complete solar systems across Pakistan.</p>
              </div>
              <div className="solutions-grid">
                {[
                  { icon: 'fa-house',    title: 'Residential Solar', sub: 'For Homes & Apartments',         desc: 'Power your entire home with clean solar energy. Eliminate electricity bills, get net-metering benefits, and protect against load-shedding with battery backup options.', features: ['3kW to 20kW systems', 'Net-metering eligible', 'Battery backup available'], price: 'Starting from Rs 350,000' },
                  { icon: 'fa-building', title: 'Commercial Solar',  sub: 'For Businesses & Offices',        desc: 'Drastically reduce your commercial electricity costs with rooftop solar. ROI typically achieved in 3-4 years with 25-year panel warranties.', features: ['20kW to 500kW systems', '3-4 year ROI', 'Tax benefits available'], price: 'Starting from Rs 2,500,000' },
                  { icon: 'fa-industry', title: 'Industrial Solar',  sub: 'For Factories & Large Facilities', desc: 'Custom-engineered solar farms for Pakistan\'s industrial sector. Reduce operating costs dramatically with utility-scale solutions.', features: ['500kW to 10MW+ systems', 'Custom engineering', 'Grid-tie & off-grid'], price: 'Custom Quote' },
                ].map((s, i) => (
                  <article key={i} className="solution-card" data-aos="fade-up" data-aos-delay={i * 120}>
                    <div className="solution-icon"><i className={`fa-solid ${s.icon}`} /></div>
                    <h3>{s.title}</h3>
                    <span className="subtitle">{s.sub}</span>
                    <p>{s.desc}</p>
                    <ul className="solution-features">
                      {s.features.map(f => <li key={f}>{f}</li>)}
                    </ul>
                    <div className="solution-price">{s.price}</div>
                    <a className="btn-outline" href="#calculator">
                      Learn More <i className="fa-solid fa-arrow-right" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════
              PROCESS
          ════════════════════════════════════════ */}
          <section className="process-section" id="process">
            <div className="container">
              <div className="stage-header" data-aos="fade-up">
                <div className="section-label" style={{ justifyContent: 'center' }}>The Process</div>
                <h2 className="section-heading">
                  From Quote to<br /><span className="yellow-glow-text">Power in 4 Steps</span>
                </h2>
              </div>
              <div className={`process-wrap${processActive ? ' active' : ''}`} ref={processRef} id="processWrap">
                <div className="timeline-line"><span /></div>
                <div className="timeline-glow-dot" />
                <div className="process-grid">
                  {[
                    { num: '01', icon: 'fa-calculator',     title: 'FREE CONSULTATION',        desc: 'Our energy experts assess your electricity bills, roof space, and energy needs to design the perfect system.' },
                    { num: '02', icon: 'fa-ruler-combined', title: 'CUSTOM DESIGN',             desc: 'We design your solar system using premium tier-1 panels and inverters, optimized for your location and usage.' },
                    { num: '03', icon: 'fa-wrench',         title: 'PROFESSIONAL INSTALLATION', desc: 'Our certified team installs your complete system in 1-3 days with full net-metering documentation support.' },
                    { num: '04', icon: 'fa-chart-line',     title: 'START SAVING',             desc: 'Watch your electricity bills drop by up to 90%. Monitor your system 24/7 via our app and web dashboard.' },
                  ].map((s, i) => (
                    <article key={i} className="process-step">
                      <div className="step-number">{s.num}</div>
                      <div className="step-icon"><i className={`fa-solid ${s.icon}`} /></div>
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════
              PRODUCTS
          ════════════════════════════════════════ */}
          <ProductsSection />

          {/* ════════════════════════════════════════
              CALCULATOR (component)
          ════════════════════════════════════════ */}
          <Calculator />

          {/* ════════════════════════════════════════
              PROJECTS (component)
          ════════════════════════════════════════ */}
          <ProjectTabs />

          {/* ════════════════════════════════════════
              WHY SOLARIS
          ════════════════════════════════════════ */}
          <section className="why-section" id="why">
            <div className="container">
              <div data-aos="fade-up">
                <div className="section-label">Why Choose Us</div>
                <h2 className="section-heading">
                  The Solaris<br /><span className="glow-text">Advantage</span>
                </h2>
              </div>
              <div className="why-layout">
                <div data-aos="fade-right">
                  <div className="advantage-graphic">
                    <div className="solar-rings" />
                    <div className="advantage-sun">☀️</div>
                    {['fa-shield-halved','fa-bolt','fa-certificate','fa-chart-line','fa-file-invoice','fa-headset'].map((ic, i) => (
                      <div key={i} className="orbit-icon"><i className={`fa-solid ${ic}`} /></div>
                    ))}
                  </div>
                  <div className="cert-row">
                    {['ISO 9001','AEDB CERTIFIED','NEPRA LICENSED','TIER-1 PANELS ONLY'].map(c => (
                      <div key={c} className="cert-badge">{c}</div>
                    ))}
                  </div>
                </div>
                <div className="advantage-grid">
                  {[
                    { icon: 'fa-shield-halved', title: '25-YEAR WARRANTY',       desc: 'Full system warranty covering panels, inverters, and installation workmanship.' },
                    { icon: 'fa-bolt',          title: 'FAST INSTALLATION',      desc: 'Complete installation in 1-3 days by our team of certified engineers.' },
                    { icon: 'fa-certificate',   title: 'TIER-1 EQUIPMENT ONLY',  desc: 'We only use globally certified Tier-1 panels and inverters from top brands.' },
                    { icon: 'fa-chart-line',    title: 'REAL-TIME MONITORING',   desc: 'Monitor your system\'s performance 24/7 via mobile app and web portal.' },
                    { icon: 'fa-file-invoice',  title: 'NET METERING SUPPORT',   desc: 'We handle all DISCO paperwork and net-metering approvals for you.' },
                    { icon: 'fa-headset',       title: '24/7 AFTER-SALES',       desc: 'Dedicated support team available around the clock post-installation.' },
                  ].map((a, i) => (
                    <article key={i} className="advantage-item card-dark" data-aos="fade-up" data-aos-delay={i * 80}>
                      <div className="advantage-icon"><i className={`fa-solid ${a.icon}`} /></div>
                      <h3>{a.title}</h3>
                      <p>{a.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════
              TESTIMONIALS (component)
          ════════════════════════════════════════ */}
          <Testimonials />

          {/* ════════════════════════════════════════
              BLOG
          ════════════════════════════════════════ */}
          <section className="blog-section" id="blog">
            <div className="container">
              <div data-aos="fade-up">
                <div className="section-label">Knowledge Center</div>
                <h2 className="section-heading">Solar Insights</h2>
                <p style={{ fontFamily: 'Inter,sans-serif', color: 'var(--gray)', fontSize: 18, lineHeight: 1.8, maxWidth: 740, marginTop: 20 }}>
                  Stay updated with the latest in solar technology, net-metering policies, and energy tips for Pakistan.
                </p>
              </div>
              <div className="blog-grid">
                {[
                  { cat: 'NET METERING', time: '8 min read', icon: 'fa-plug',      date: 'MAY 10, 2025',   title: 'Complete Guide to Net Metering in Pakistan — 2025 Update',              desc: 'Everything you need to know about net metering policy, DISCO application process, and how to start earning from your solar system.', tags: ['Net Metering','NEPRA','Savings'] },
                  { cat: 'TECHNOLOGY',   time: '6 min read', icon: 'fa-microchip', date: 'APRIL 22, 2025', title: 'Tier-1 vs Tier-2 Solar Panels — Why It Matters for Pakistanis',         desc: 'Not all solar panels are equal. We break down the critical differences between panel grades and why cutting corners costs more.',      tags: ['Panels','Quality','Investment'] },
                  { cat: 'SAVINGS',      time: '10 min read',icon: 'fa-piggy-bank',date: 'MARCH 15, 2025', title: 'How a 10kW Solar System Saves Rs 2.5 Million Over 25 Years',             desc: 'A detailed financial breakdown of a real Solaris installation — actual electricity bills before and after, with ROI analysis.',       tags: ['ROI','Savings','Case Study'] },
                ].map((b, i) => (
                  <article key={i} className="blog-card card-dark" data-aos="fade-up" data-aos-delay={i * 120}>
                    <div className="blog-art">
                      <span className="blog-cat">{b.cat}</span>
                      <span className="read-time">{b.time}</span>
                      <i className={`fa-solid ${b.icon}`} />
                    </div>
                    <div className="blog-body">
                      <div className="blog-date">{b.date}</div>
                      <h3>{b.title}</h3>
                      <p>{b.desc}</p>
                      <div className="blog-tags">{b.tags.map(t => <span key={t}>{t}</span>)}</div>
                      <a href="#contact" className="read-more">
                        Read More <i className="fa-solid fa-arrow-right" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════
              ABOUT
          ════════════════════════════════════════ */}
          <section
            className={`about-section${aboutActive ? ' active' : ''}`}
            id="about"
            ref={aboutRef}
          >
            <div className="container">
              <div className="about-layout">
                <div className="about-copy" data-aos="fade-right">
                  <div className="section-label">About Solaris Energy</div>
                  <h2 className="section-heading">
                    Pakistan&apos;s Most<br /><span className="glow-text">Trusted Solar Brand</span>
                  </h2>
                  <div className="animated-divider" />
                  <p>Founded in 2015, Solaris Energy has grown from a small team of passionate engineers to Pakistan&apos;s leading solar solutions provider. We have installed over 500 solar systems across the country, generating more than 50MW of clean energy.</p>
                  <p>Our team of 150+ certified engineers and technicians brings global expertise with local understanding. We are AEDB certified, NEPRA licensed, and ISO 9001 compliant — ensuring the highest standards in every installation.</p>
                  <div className="team-stats">
                    {[{ v: '150+', l: 'ENGINEERS' },{ v: '500+', l: 'PROJECTS' },{ v: '10YR', l: 'EXPERIENCE' }].map(s => (
                      <div key={s.l} className="team-stat"><strong>{s.v}</strong><span>{s.l}</span></div>
                    ))}
                  </div>
                  <div className="about-actions">
                    <a className="btn-primary" href="#contact">Work With Us</a>
                    <a className="btn-outline" href="#projects">View Projects</a>
                  </div>
                </div>

                <div data-aos="fade-left">
                  <div className="gauge-card card-dark">
                    <div className="gauge-wrap">
                      <svg className="gauge-svg" viewBox="0 0 240 240">
                        <defs>
                          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#00d4ff" />
                            <stop offset="100%" stopColor="#f5c842" />
                          </linearGradient>
                        </defs>
                        <circle className="gauge-bg"       cx="120" cy="120" r="100" />
                        <circle className="gauge-progress" cx="120" cy="120" r="100" />
                      </svg>
                      <div className="gauge-center">
                        <strong id="marketGauge">{gaugeNumber}%</strong>
                        <span>Market Share</span>
                      </div>
                    </div>
                    <h3 style={{ color: '#fff', marginBottom: 8 }}>Pakistan Solar Market</h3>
                    <p style={{ fontFamily: 'Inter,sans-serif', color: 'var(--gray)', fontSize: 14, marginBottom: 24 }}>
                      Solaris holds the largest market share among certified tier-1 solar installers in Punjab.
                    </p>
                    <div className="milestones">
                      {[{ v: '2015', l: 'Founded' },{ v: '500+', l: 'Installations' },{ v: '50MW', l: 'Generated' },{ v: '98%', l: 'Satisfaction' }].map(m => (
                        <div key={m.l} className="milestone"><strong>{m.v}</strong><span>{m.l}</span></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════
              CONTACT
          ════════════════════════════════════════ */}
          <section className="contact-section" id="contact">
            <div className="container">
              <div className="stage-header" data-aos="fade-up">
                <div className="section-label" style={{ justifyContent: 'center' }}>Get In Touch</div>
                <h2 className="section-heading">
                  Start Your Solar<br /><span className="yellow-glow-text">Journey Today</span>
                </h2>
              </div>
              <div className="contact-layout">
                {/* Info */}
                <div data-aos="fade-right">
                  <p className="contact-intro">
                    Ready to cut your electricity bills by up to 90%? Our solar consultants are available 6 days a week. Get a free site survey and detailed proposal within 24 hours.
                  </p>
                  <div className="contact-info-stack">
                    {[
                      { cls: '',         icon: 'fa-phone',       title: 'Call Us',       strong: '+92 300 000 0000', sub: 'Mon–Sat, 9am – 6pm' },
                      { cls: 'whatsapp', icon: 'fa-brands fa-whatsapp', title: 'WhatsApp', strong: '+92 300 000 0000', sub: 'Quick response, 24/7' },
                      { cls: '',         icon: 'fa-envelope',    title: 'Email Us',      strong: 'info@solarispk.com', sub: 'We reply within 2 hours' },
                      { cls: '',         icon: 'fa-location-dot',title: 'Visit Us',      strong: '123 Solar Street, DHA Phase 5', sub: 'Lahore, Pakistan' },
                    ].map((c, i) => (
                      <div key={i} className={`contact-info-card card-dark${c.cls ? ` ${c.cls}` : ''}`}>
                        <i className={`fa-solid ${c.icon}`} />
                        <div>
                          <h3>{c.title}</h3>
                          <strong>{c.strong}</strong>
                          <span>{c.sub}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="social-row">
                    {['fa-facebook-f','fa-instagram','fa-linkedin-in','fa-youtube','fa-whatsapp'].map(i => (
                      <a key={i} href="#" aria-label={i}><i className={`fa-brands ${i}`} /></a>
                    ))}
                  </div>
                </div>

                {/* Form */}
                <div className="contact-form-card card-dark" data-aos="fade-left">
                  <h3>Get Your Free Quote</h3>
                  <p>Fill in your details and we'll prepare a custom solar proposal for you.</p>
                  <form onSubmit={handleFormSubmit}>
                    <div className="form-grid">
                      <div className="field"><label>Full Name</label><input type="text" placeholder="Ahmed Khan" required /></div>
                      <div className="field"><label>Phone Number</label><input type="tel" placeholder="+92 300 000 0000" required /></div>
                      <div className="field"><label>Email Address</label><input type="email" placeholder="ahmed@example.com" /></div>
                      <div className="field">
                        <label>City</label>
                        <select defaultValue="">
                          <option value="" disabled>Select City</option>
                          {['Lahore','Karachi','Islamabad','Rawalpindi','Faisalabad','Multan','Sialkot','Peshawar','Quetta'].map(c => (
                            <option key={c} value={c.toLowerCase()}>{c}</option>
                          ))}
                        </select>
                      </div>
                      <div className="field full">
                        <label>Monthly Electricity Bill</label>
                        <select defaultValue="">
                          <option value="" disabled>Select approximate bill</option>
                          {['Under Rs 5,000','Rs 5,000 – 10,000','Rs 10,000 – 25,000','Rs 25,000 – 50,000','Rs 50,000 – 100,000','Above Rs 100,000'].map(b => (
                            <option key={b} value={b}>{b}</option>
                          ))}
                        </select>
                      </div>
                      <div className="field full">
                        <label>System Type</label>
                        <div className="radio-pills">
                          {['Residential','Commercial','Industrial','Not Sure'].map(t => (
                            <label key={t} className="radio-pill">
                              <input type="radio" name="type" value={t.toLowerCase()} />
                              <span>{t}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div className="field full">
                        <label>Additional Message</label>
                        <textarea rows={3} placeholder="Any specific requirements or questions..." />
                      </div>
                    </div>
                    <div className="form-submit-wrap">
                      <button type="submit" className="btn-primary" id="submitBtn">
                        {formSubmitted ? '✓ Request Sent!' : 'Submit Request'} <i className="fa-solid fa-arrow-right" />
                      </button>
                    </div>
                    {formSubmitted && (
                      <p className="success-message show">
                        ✅ Thank you! Our energy consultant will contact you within 24 hours with a detailed solar proposal.
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />

        {/* ── Floating WhatsApp ── */}
        <a className="whatsapp-float" href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <i className="fa-brands fa-whatsapp" />
        </a>

        {/* ── Live Ticker ── */}
        <div className="live-ticker" aria-live="polite">
          <div className="ticker-top"><i className="ticker-dot" /> ⚡ LIVE</div>
          <div className="ticker-small">Our systems are generating</div>
          <div className="ticker-number">{tickerVal.toLocaleString()} kWh</div>
          <div className="ticker-today">+ today</div>
        </div>

        {/* ── Back to Top ── */}
        <button
          className={`back-top${backTop ? ' visible' : ''}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <i className="fa-solid fa-arrow-up" />
        </button>
      </div>

      {/* ── Video Modal ── */}
      <div
        className={`video-modal${videoOpen ? ' active' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Solaris Energy video"
        onClick={e => { if (e.target === e.currentTarget) setVideoOpen(false); }}
      >
        <div className="video-box">
          <button
            className="video-close"
            onClick={() => setVideoOpen(false)}
            aria-label="Close video"
          >
            <i className="fa-solid fa-xmark" />
          </button>
          <div>
            <div className="play-symbol"><i className="fa-solid fa-play" /></div>
            <h3>How Solaris Energy Works</h3>
            <p>Replace this modal with your embedded YouTube/Vimeo video or an animated explainer. The iframe can be placed here directly.</p>
          </div>
        </div>
      </div>
    </>
  );
}

/* ════════════════════════════════════════
   PRODUCTS SECTION — inline since it's large
   and only needed on the home page
════════════════════════════════════════ */
function ProductsSection() {
  const [tab, setTab] = useState<'panels' | 'inverters' | 'batteries' | 'accessories'>('panels');

  const PANELS = [
    { emoji: '☀️', watt: '550W', brand: 'JINKO SOLAR',   name: 'JKM550M-72HL4',    desc: 'Mono PERC bifacial panel with 21.4% efficiency. Industry-leading 30-year linear power warranty.',  specs: ['550W', '21.4%', 'Bifacial', 'Tier-1'], price: 'Rs 12,500' },
    { emoji: '⚡', watt: '580W', brand: 'LONGi SOLAR',   name: 'Hi-MO 6 580W',     desc: 'Premium monocrystalline panel with advanced anti-PID technology and excellent low-light performance.',specs: ['580W', '22.1%', 'Mono', 'Tier-1'],     price: 'Rs 13,800' },
    { emoji: '🔆', watt: '545W', brand: 'CANADIAN SOLAR',name: 'CS6W-545MS',       desc: 'High-efficiency HiKu6 panel with multi-busbar technology for superior power output.',             specs: ['545W', '21.1%', 'Mono', 'Tier-1'],     price: 'Rs 11,900' },
  ];
  const INVERTERS = [
    { emoji: '🔌', watt: '10kW', brand: 'HUAWEI',    name: 'SUN2000-10KTL',    desc: 'Smart string inverter with AI-powered MPPT and 98.6% peak efficiency for premium installations.', specs: ['10kW', '98.6%', 'Smart', 'Warranty: 10yr'], price: 'Rs 95,000'  },
    { emoji: '⚡', watt: '8kW',  brand: 'SUNGROW',   name: 'SG8.0RT',          desc: 'Reliable hybrid inverter compatible with battery storage. Ideal for net-metering + backup systems.', specs: ['8kW',  '98.4%', 'Hybrid','Warranty: 10yr'], price: 'Rs 78,000'  },
    { emoji: '🔋', watt: '5kW',  brand: 'GROWATT',   name: 'SPF 5000 TL HVM',  desc: 'Affordable yet reliable off-grid/hybrid inverter with perfect Pakistan grid compatibility.',      specs: ['5kW',  '97.6%', 'Hybrid','Warranty: 5yr'],  price: 'Rs 45,000'  },
  ];
  const BATTERIES = [
    { emoji: '🔋', watt: '10kWh', brand: 'PYLONTECH',  name: 'US3000C LiFePO4', desc: 'Premium lithium iron phosphate battery with 6000+ cycle life and BMS protection.', specs: ['10kWh','LiFePO4','6000 cycles','10yr warranty'], price: 'Rs 220,000' },
    { emoji: '⚡', watt: '5kWh',  brand: 'DYNESS',     name: 'Tower T7',        desc: 'Modular stackable battery system. Expandable up to 35kWh for larger storage needs.',  specs: ['5kWh', 'LiFePO4','4000 cycles','5yr warranty'],  price: 'Rs 115,000' },
    { emoji: '🔆', watt: '3.5kWh',brand: 'SOLAX',      name: 'Triple Power',    desc: 'Affordable entry-level battery perfectly sized for small residential systems.',       specs: ['3.5kWh','Li-ion', '3000 cycles','5yr warranty'],  price: 'Rs 85,000'  },
  ];

  const PRODUCTS: Record<string, typeof PANELS> = { panels: PANELS, inverters: INVERTERS, batteries: BATTERIES };
  const current = PRODUCTS[tab] ?? PANELS;

  return (
    <section className="products-section" id="products">
      <div className="container">
        <div className="stage-header" data-aos="fade-up">
          <div className="section-label" style={{ justifyContent: 'center' }}>Our Equipment</div>
          <h2 className="section-heading">
            Tier-1 Products<br /><span className="yellow-glow-text">Only</span>
          </h2>
          <p>We source exclusively from globally-certified manufacturers. Every product carries full manufacturer warranty.</p>
        </div>

        <div className="tabs">
          {(['panels','inverters','batteries'] as const).map(t => (
            <button
              key={t}
              className={`tab-btn${tab === t ? ' active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t === 'panels' ? '☀️ Solar Panels' : t === 'inverters' ? '⚡ Inverters' : '🔋 Batteries'}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {current.map((p, i) => (
            <article key={i} className="product-card card-dark" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="product-art" style={{ fontSize: 72 }}>
                {p.emoji}
                <span className="wattage">{p.watt}</span>
              </div>
              <div className="product-body">
                <span className="product-brand">{p.brand}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="product-specs">
                  {p.specs.map(s => <span key={s}>{s}</span>)}
                </div>
                <div className="product-price">{p.price}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Utility ── */
function animateNumber(
  target:   number,
  duration: number,
  setter:   (v: number) => void,
) {
  let start: number | null = null;
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
  const frame = (ts: number) => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    setter(Math.round(easeOut(p) * target));
    if (p < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
