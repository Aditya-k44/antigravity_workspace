import { ShieldCheck, Target, MapPin, Layers, Award } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/productsData';

const ICON_MAP = {
  ShieldCheck,
  Target,
  MapPin,
  Layers
};

export default function WhyChooseUsSection() {
  return (
    <section className="section" id="why-us" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        <div className="section-intro">
          <div className="badge-tag">
            <Award size={13} />
            <span>Why Choose Us</span>
          </div>
          <h2 className="section-h2">Proven Reliability for Demanding Industries</h2>
          <p>
            Combining sub-micron engineering, robust fabrication, and dedicated executive oversight on every delivery.
          </p>
        </div>

        <div className="why-grid">
          {WHY_CHOOSE_US.map((item, idx) => {
            const IconComponent = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <div key={idx} className="why-card">
                <div className="why-icon-wrap">
                  <IconComponent size={22} />
                </div>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-desc">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
