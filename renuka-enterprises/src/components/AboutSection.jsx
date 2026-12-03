import { Award, CheckCircle2 } from 'lucide-react';
import { ABOUT_FEATURES } from '../data/productsData';

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-box">
          <div className="about-header">
            <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
              <Award size={13} />
              <span>About Renuka Enterprises</span>
            </div>
            <h2 className="section-h2" style={{ marginBottom: '1rem' }}>
              Engineered with Precision. Built for Industrial Reliability.
            </h2>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
              Located in the industrial corridor of <strong>MIDC Waluj, Chh. Sambhaji Nagar</strong>, Renuka Enterprises is a multi-capability engineering manufacturer. We specialize in WIP Trolley & Complete Automatic SS Duct Cleaning System,high-precision replacement machine spares for pharmaceutical process and packaging lines, stainless steel process tanks, hydraulic power packs, chemical-resistant fluoropolymer valves, and plant utility operations.
            </p>
          </div>

          <div className="about-features-grid">
            {ABOUT_FEATURES.map((feat) => (
              <div key={feat.title} className="about-feat-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={18} color="var(--accent)" />
                  <h3 className="about-feat-title">{feat.title}</h3>
                </div>
                <p style={{ fontSize: '0.88rem' }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
