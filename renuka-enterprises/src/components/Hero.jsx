import { ArrowRight, Phone, ShieldCheck, MapPin } from 'lucide-react';
import { COMPANY_INFO, HERO_METRICS } from '../data/productsData';

export default function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="container">
        <div className="hero-content">
          {/* Top Trust Badge */}
          <div className="badge-tag hero-badge">
            <ShieldCheck size={14} />
            <span>Trusted Industrial Manufacturer • MIDC Waluj</span>
          </div>

          {/* Hero Main Headline */}
          <h1 className="hero-title">
            Precision Engineering & <span>Industrial Process Solutions</span>
          </h1>

          {/* Hero Subtitle / Description */}
          <p className="hero-desc">
            Based in <strong>MIDC Waluj, Chh. Sambhaji Nagar</strong>, Renuka Enterprises delivers precision pharmaceutical machine spares, Automated Duct Cleaning System With WIP trolly, heavy-duty hydraulic power packs, stainless steel process tanks, and turnkey industrial automation.
          </p>

          {/* Action CTAs */}
          <div className="hero-actions">
            <a href="#products" className="btn btn-primary btn-pill">
              <span>Explore Products</span>
              <ArrowRight size={16} />
            </a>

            <a href="#contact" className="btn btn-secondary btn-pill">
              <Phone size={15} />
              <span>Contact Partners Directly</span>
            </a>
          </div>

          {/* Location Indicator */}
          <div className="hero-location-pill">
            <MapPin size={15} color="var(--accent)" />
            <span>{COMPANY_INFO.location}</span>
          </div>

          {/* Key Industrial Metrics & Trust Bar */}
          <div className="hero-metrics-bar">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="hero-metric-item">
                <span className="hero-metric-val">{metric.value}</span>
                <span className="hero-metric-label">{metric.label}</span>
                <span className="hero-metric-sub">{metric.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
