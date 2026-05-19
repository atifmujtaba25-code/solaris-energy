// ============================================================
//  SOLARIS ENERGY — Footer.tsx
//  Paste this file at: src/components/Footer.tsx
// ============================================================

export default function Footer() {
  return (
    <footer className="site-footer">
      {/* CTA Strip */}
      <div className="footer-strip">
        <div className="container">
          <div className="footer-strip-inner">
            <div>
              <h2>Ready to Go Solar?</h2>
              <p>Get a free site survey and custom quote within 24 hours.</p>
            </div>
            <div className="footer-actions">
              <a className="btn-primary" href="#calculator">
                <i className="fa-solid fa-solar-panel" /> Get Free Quote
              </a>
              <a className="btn-outline" href="tel:+923000000000">
                <i className="fa-solid fa-phone" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <a href="#home" className="logo">
                <svg className="logo-sun" viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="18" fill="#f5c842" />
                  <g stroke="#f5c842" strokeWidth="6" strokeLinecap="round">
                    <line x1="50" y1="6"  x2="50" y2="21" /><line x1="50" y1="79" x2="50" y2="94" />
                    <line x1="6"  y1="50" x2="21" y2="50" /><line x1="79" y1="50" x2="94" y2="50" />
                    <line x1="19" y1="19" x2="29" y2="29" /><line x1="71" y1="71" x2="81" y2="81" />
                    <line x1="81" y1="19" x2="71" y2="29" /><line x1="29" y1="71" x2="19" y2="81" />
                  </g>
                </svg>
                <div className="logo-word"><strong>SOLARIS</strong><span>ENERGY</span></div>
              </a>
              <p className="footer-tagline">"Powering Pakistan's Solar Future"</p>
              <p>Pakistan's premium solar energy solutions provider. Serving homes, businesses, and industries since 2015 with certified tier-1 equipment and guaranteed workmanship.</p>
              <div className="footer-social">
                <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
                <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
                <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a>
                <a href="#" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
                <a href="#" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#solutions">Solutions</a></li>
                <li><a href="#products">Products</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#calculator">Calculator</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            {/* Services */}
            <div className="footer-col">
              <h3>Services</h3>
              <ul>
                <li><a href="#solutions">Residential Solar</a></li>
                <li><a href="#solutions">Commercial Solar</a></li>
                <li><a href="#solutions">Industrial Solar</a></li>
                <li><a href="#contact">Net Metering</a></li>
                <li><a href="#contact">Battery Storage</a></li>
                <li><a href="#contact">System Maintenance</a></li>
                <li><a href="#contact">Energy Audit</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-col">
              <h3>Contact Us</h3>
              <div className="footer-contact-line">
                <i className="fa-solid fa-location-dot" />
                <span>123 Solar Street, DHA Phase 5, Lahore, Punjab, Pakistan</span>
              </div>
              <div className="footer-contact-line">
                <i className="fa-solid fa-phone" />
                <span>+92 300 000 0000<br />+92 42 000 0000</span>
              </div>
              <div className="footer-contact-line">
                <i className="fa-solid fa-envelope" />
                <span>info@solarispk.com<br />sales@solarispk.com</span>
              </div>
              <div className="footer-contact-line">
                <i className="fa-solid fa-clock" />
                <span>Mon–Sat: 9am – 6pm<br />Sunday: Closed</span>
              </div>
              <div className="footer-certifications">
                <span>ISO 9001</span>
                <span>AEDB CERTIFIED</span>
                <span>NEPRA LICENSED</span>
                <span>TIER-1 ONLY</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <span>© {new Date().getFullYear()} Solaris Energy Pakistan. All rights reserved.</span>
            <span>Designed & Built for Pakistan's Solar Revolution ☀️</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
