'use client';
// ============================================================
//  SOLARIS ENERGY — Navbar.tsx
//  Paste this file at: src/components/Navbar.tsx
// ============================================================

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '#home',        label: 'Home'       },
  { href: '#solutions',   label: 'Solutions'  },
  { href: '#products',    label: 'Products'   },
  { href: '#projects',    label: 'Projects'   },
  { href: '#calculator',  label: 'Calculator' },
  { href: '#about',       label: 'About'      },
  { href: '#blog',        label: 'Blog'       },
  { href: '#contact',     label: 'Contact'    },
];

export default function Navbar() {
  const [isOpen,    setIsOpen]    = useState(false);
  const [scrolled,  setScrolled]  = useState(false);

  /* ── Scroll listener ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Lock body scroll when menu open ── */
  useEffect(() => {
    document.body.classList.toggle('locked', isOpen);
    return () => document.body.classList.remove('locked');
  }, [isOpen]);

  /* ── Escape key closes menu ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const close = () => setIsOpen(false);

  /* ── FIX: No e.preventDefault() — just a plain toggle ── */
  const toggle = () => setIsOpen(prev => !prev);

  return (
    <>
      {/* ── Desktop Navbar ── */}
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <a href="#home" className="logo" aria-label="Solaris Energy Home">
          <svg className="logo-sun" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="18" fill="#f5c842" />
            <g stroke="#f5c842" strokeWidth="6" strokeLinecap="round">
              <line x1="50" y1="6"  x2="50" y2="21" />
              <line x1="50" y1="79" x2="50" y2="94" />
              <line x1="6"  y1="50" x2="21" y2="50" />
              <line x1="79" y1="50" x2="94" y2="50" />
              <line x1="19" y1="19" x2="29" y2="29" />
              <line x1="71" y1="71" x2="81" y2="81" />
              <line x1="81" y1="19" x2="71" y2="29" />
              <line x1="29" y1="71" x2="19" y2="81" />
            </g>
          </svg>
          <div className="logo-word">
            <strong>SOLARIS</strong><span>ENERGY</span>
          </div>
          <i className="live-dot" aria-hidden="true" />
        </a>

        <div className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </div>

        <div className="nav-right">
          <a className="phone-link" href="tel:+923000000000">
            <i className="fa-solid fa-phone" /> +92 300 000 0000
          </a>
          <a className="btn-primary" href="#calculator">Get Free Quote</a>
        </div>

        {/*
          ── MOBILE HAMBURGER FIX ──
          • No e.preventDefault() — it breaks synthesized tap→click on iOS
          • touch-action: manipulation is set in CSS (globals.css)
          • z-index: 10001 keeps button above the menu overlay (z-index: 9998)
        */}
        <button
          className={`hamburger${isOpen ? ' active' : ''}`}
          id="hamburger"
          onClick={toggle}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* ── Mobile Full-screen Menu ── */}
      <div
        className={`mobile-menu${isOpen ? ' active' : ''}`}
        id="mobileMenu"
        aria-hidden={!isOpen}
        role="dialog"
        aria-modal="true"
      >
        <div className="mobile-menu-inner">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
