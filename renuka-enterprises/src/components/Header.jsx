import { Sun, Moon, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS } from '../data/productsData';

export default function Header({ isDarkMode, onToggleTheme }) {
  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner">
          {/* Brand Monogram & Name */}
          <a href="#" className="brand-logo">
            <div className="brand-monogram">RE</div>
            <div className="brand-text-group">
              <span className="brand-name">{COMPANY_INFO.name}</span>
              <span className="brand-sub">MIDC Waluj • Chh. Sambhaji Nagar</span>
            </div>
          </a>

          {/* Minimal Nav Menu */}
          <nav aria-label="Main Navigation">
            <ul className="nav-menu">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Controls: Theme Switcher & Contact Button */}
          <div className="header-controls">
            {/* Theme Toggle Button */}
            <button
              onClick={onToggleTheme}
              className="theme-toggle-btn"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle theme mode"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Direct Contact Button */}
            <a
              href="#contact"
              className="btn btn-sm btn-primary btn-pill"
              style={{ gap: '0.35rem' }}
            >
              <span>Contact Us</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
