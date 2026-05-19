'use client';
// ============================================================
//  SOLARIS ENERGY — Calculator.tsx
//  Paste this file at: src/components/Calculator.tsx
// ============================================================

import React, { useState, useCallback } from 'react';

/* ── Helpers ── */
const formatRs = (n: number) =>
  'Rs ' + n.toLocaleString('en-PK');

const getRangePercent = (val: number, min: number, max: number) =>
  Math.round(((val - min) / (max - min)) * 100) + '%';

/* ── Types ── */
type SystemType = 'on-grid' | 'hybrid' | 'off-grid';

export default function Calculator() {
  const [bill,       setBill]       = useState(15000);
  const [systemSize, setSystemSize] = useState(5);
  const [systemType, setSystemType] = useState<SystemType>('on-grid');
  const [location,   setLocation]   = useState('punjab');
  const [submitted,  setSubmitted]  = useState(false);

  /* ── Calculations ── */
  const monthlyGeneration = Math.round(systemSize * 150);
  const ratePerUnit        = location === 'karachi' ? 28 : 35;
  const monthlySavings     = Math.min(Math.round(monthlyGeneration * ratePerUnit), bill);
  const annualSavings      = monthlySavings * 12;
  const systemCost         = systemSize * 85000 + (systemType === 'hybrid' ? 150000 : systemType === 'off-grid' ? 280000 : 0);
  const roi                = +(systemCost / annualSavings).toFixed(1);
  const savings25yr        = annualSavings * 25 - systemCost;
  const billCoverage       = Math.min(Math.round((monthlySavings / bill) * 100), 95);
  const co2                = (systemSize * 0.24).toFixed(1);

  /* ── FIX: onTouchMove for mobile mid-drag updates ── */
  const handleBillChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setBill(Number(e.target.value));
  }, []);

  const handleBillTouch = useCallback((e: React.TouchEvent<HTMLInputElement>) => {
    setBill(Number((e.target as HTMLInputElement).value));
  }, []);

  const handleSizeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSystemSize(Number(e.target.value));
  }, []);

  const handleSizeTouch = useCallback((e: React.TouchEvent<HTMLInputElement>) => {
    setSystemSize(Number((e.target as HTMLInputElement).value));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="calculator-section" id="calculator">
      <div className="container">
        <div className="stage-header" data-aos="fade-up">
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Solar Savings Calculator
          </div>
          <h2 className="section-heading">
            Calculate Your<br />
            <span className="yellow-glow-text">Solar Savings</span>
          </h2>
          <p>Enter your monthly electricity bill and we'll show you exactly how much you'll save.</p>
        </div>

        <div className="calculator-grid" data-aos="fade-up">
          {/* ── LEFT: Inputs ── */}
          <div className="calculator-card">

            {/* Monthly Bill Slider */}
            <div className="form-block">
              <div className="form-label">
                Monthly Electricity Bill
                <span className="live-value">{formatRs(bill)}</span>
              </div>
              {/*
                ── SLIDER FIX ──
                • onChange  → fires on desktop + touchend on mobile
                • onTouchMove → fires during drag on iOS/Android
                • touch-action: pan-x is set in globals.css
                • --range CSS var drives the filled-track gradient
              */}
              <input
                type="range"
                min={2000}
                max={100000}
                step={1000}
                value={bill}
                onChange={handleBillChange}
                onTouchMove={handleBillTouch}
                style={{ '--range': getRangePercent(bill, 2000, 100000) } as React.CSSProperties}
                aria-label="Monthly bill amount"
              />
            </div>

            {/* System Size Slider */}
            <div className="form-block">
              <div className="form-label">
                System Size
                <span className="live-value">{systemSize} kW</span>
              </div>
              <input
                type="range"
                min={3}
                max={100}
                step={1}
                value={systemSize}
                onChange={handleSizeChange}
                onTouchMove={handleSizeTouch}
                style={{ '--range': getRangePercent(systemSize, 3, 100) } as React.CSSProperties}
                aria-label="System size in kilowatts"
              />
            </div>

            {/* System Type Toggle */}
            <div className="form-block">
              <div className="form-label">System Type</div>
              <div className="toggle-row">
                {(['on-grid', 'hybrid', 'off-grid'] as SystemType[]).map(t => (
                  <button
                    key={t}
                    className={`toggle-btn${systemType === t ? ' active' : ''}`}
                    onClick={() => setSystemType(t)}
                    type="button"
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Location Select */}
            <div className="form-block">
              <div className="form-label">Location</div>
              <select
                className="calc-select"
                value={location}
                onChange={e => setLocation(e.target.value)}
              >
                <option value="punjab">Punjab (LESCO/FESCO/GEPCO)</option>
                <option value="karachi">Karachi (HESCO/KESC)</option>
                <option value="kpk">KPK (PESCO)</option>
                <option value="sindh">Sindh (HESCO/SEPCO)</option>
                <option value="balochistan">Balochistan (QESCO)</option>
              </select>
            </div>
          </div>

          {/* ── RIGHT: Results ── */}
          <div className="results-card">
            <div className="results-title">YOUR SOLAR ANALYSIS</div>

            <div className="result-row">
              <span>Monthly Bill</span>
              <strong>{formatRs(bill)}</strong>
            </div>
            <div className="result-row">
              <span>Recommended Size</span>
              <strong>{systemSize} kW</strong>
            </div>
            <div className="result-row">
              <span>Monthly Generation</span>
              <strong>{monthlyGeneration.toLocaleString()} kWh</strong>
            </div>
            <div className="result-row">
              <span>Monthly Savings</span>
              <strong className="green">{formatRs(monthlySavings)}</strong>
            </div>
            <div className="result-row">
              <span>Annual Savings</span>
              <strong className="green">{formatRs(annualSavings)}</strong>
            </div>
            <div className="result-row">
              <span>System Cost</span>
              <strong>{formatRs(systemCost)}</strong>
            </div>
            <div className="result-row">
              <span>ROI Period</span>
              <strong className="yellow">{roi} Years</strong>
            </div>

            <div className="big-saving">
              <span>25-YEAR TOTAL SAVINGS</span>
              <strong className="yellow-glow-text">{formatRs(savings25yr)}</strong>
            </div>

            <div className="coverage-label">
              <span>Bill Coverage</span>
              <span id="coverageText">{billCoverage}%</span>
            </div>
            <div className="coverage-bar">
              <span
                className="coverage-fill"
                style={{ width: `${billCoverage}%` }}
              />
            </div>

            <p className="co2">🌿 {co2} Tons CO₂ saved per year</p>

            <form onSubmit={handleSubmit}>
              <button type="submit" className="btn-primary" id="submitBtn">
                {submitted
                  ? '✓ Request Sent!'
                  : 'Get Detailed Quote'
                }
                {!submitted && <i className="fa-solid fa-arrow-right" />}
              </button>
              {submitted && (
                <p className="success-message show">
                  ✅ Thank you! Our energy consultant will contact you within 24 hours
                  with a detailed proposal for your {systemSize}kW system.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
