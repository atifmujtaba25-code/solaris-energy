'use client';
// ============================================================
//  SOLARIS ENERGY — ProjectTabs.tsx
//  Paste this file at: src/components/ProjectTabs.tsx
// ============================================================

import React, { useState } from 'react';

const TABS = [
  { label: 'All Projects',  filter: 'all'        },
  { label: 'Residential',   filter: 'residential' },
  { label: 'Commercial',    filter: 'commercial'  },
  { label: 'Industrial',    filter: 'industrial'  },
];

const PROJECTS = [
  { cat: 'residential', tall: true,  badge: 'Residential', location: 'DHA Lahore',          title: 'DHA Phase 5 Villa',          size: '15 kW',  gen: '1,800 kWh/mo',  saving: 'Rs 63,000/mo',  bg: '#0d2040' },
  { cat: 'commercial',  tall: false, badge: 'Commercial',  location: 'Gulberg, Lahore',      title: 'Corporate Office Tower',     size: '100 kW', gen: '12,000 kWh/mo', saving: 'Rs 420,000/mo', bg: '#0a1a30' },
  { cat: 'industrial',  tall: false, badge: 'Industrial',  location: 'Faisalabad',           title: 'Textile Mill Complex',       size: '500 kW', gen: '60,000 kWh/mo', saving: 'Rs 2.1M/mo',    bg: '#091520' },
  { cat: 'residential', tall: false, badge: 'Residential', location: 'Bahria Town, Rwp',     title: 'Bahria Town Residency',      size: '10 kW',  gen: '1,200 kWh/mo',  saving: 'Rs 42,000/mo',  bg: '#0d2040' },
  { cat: 'commercial',  tall: true,  badge: 'Commercial',  location: 'Karachi',              title: 'Mall of Karachi Rooftop',    size: '200 kW', gen: '24,000 kWh/mo', saving: 'Rs 840,000/mo', bg: '#0a1a30' },
  { cat: 'industrial',  tall: false, badge: 'Industrial',  location: 'Sialkot',              title: 'Sports Goods Factory',       size: '300 kW', gen: '36,000 kWh/mo', saving: 'Rs 1.26M/mo',   bg: '#091520' },
  { cat: 'residential', tall: false, badge: 'Residential', location: 'F-10, Islamabad',      title: 'F-10 Luxury Home',           size: '20 kW',  gen: '2,400 kWh/mo',  saving: 'Rs 84,000/mo',  bg: '#0d2040' },
  { cat: 'commercial',  tall: false, badge: 'Commercial',  location: 'Multan',               title: 'Multan Business Center',     size: '75 kW',  gen: '9,000 kWh/mo',  saving: 'Rs 315,000/mo', bg: '#0a1a30' },
];

export default function ProjectTabs() {
  const [active, setActive] = useState('all');

  const visible = PROJECTS.filter(p => active === 'all' || p.cat === active);

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="stage-header" data-aos="fade-up">
          <div className="section-label" style={{ justifyContent: 'center' }}>Our Work</div>
          <h2 className="section-heading">
            Installed Across<br />
            <span className="glow-text">Pakistan</span>
          </h2>
          <p>500+ successful solar installations from 3kW homes to 1MW+ industrial plants.</p>
        </div>

        {/* Tabs */}
        <div className="tabs project-tabs">
          {TABS.map(t => (
            <button
              key={t.filter}
              className={`tab-btn${active === t.filter ? ' active' : ''}`}
              onClick={() => setActive(t.filter)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="projects-grid">
          {visible.map((p, i) => (
            <article
              key={i}
              className={`project-card${p.tall ? ' tall' : ''}`}
              data-cat={p.cat}
              style={{
                animation: `fadeUp .45s ease ${i * 35}ms both`,
                background: p.bg,
              }}
            >
              {/* Placeholder visual instead of real image */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: `linear-gradient(135deg, ${p.bg}, #050a0e)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '64px',
                  position: 'absolute',
                  inset: 0,
                }}
              >
                {p.cat === 'industrial' ? '🏭' : p.cat === 'commercial' ? '🏢' : '🏠'}
              </div>

              <div className="project-overlay" />
              <div className="project-content">
                <div className="project-meta">
                  <span className="project-badge">{p.badge}</span>
                  <span className="project-location">
                    <i className="fa-solid fa-location-dot" style={{ marginRight: 5 }} />
                    {p.location}
                  </span>
                </div>
                <h3>{p.title}</h3>
                <span className="project-size">{p.size}</span>
                <div className="project-stats">
                  <div className="project-stat">
                    Generation: <strong>{p.gen}</strong>
                  </div>
                  <div className="project-stat">
                    Savings: <strong>{p.saving}</strong>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
