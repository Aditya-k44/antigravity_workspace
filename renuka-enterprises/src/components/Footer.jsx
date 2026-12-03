import { COMPANY_INFO, NAV_LINKS } from '../data/productsData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer-clean">
      <div className="container">
        <div className="footer-inner-clean">
          {/* Logo & Location */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="brand-monogram" style={{ width: '34px', height: '34px', fontSize: '0.95rem' }}>
              RE
            </div>
            <div>
              <div style={{ fontWeight: 800, color: 'var(--text-main)', fontSize: '1.05rem' }}>
                {COMPANY_INFO.name}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {COMPANY_INFO.location}
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="footer-links">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div style={{ fontSize: '0.8rem', color: 'var(--text-faint)' }}>
            © {CURRENT_YEAR} {COMPANY_INFO.name}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
