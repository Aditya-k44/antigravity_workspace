import { Quote, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../data/productsData';

export default function TestimonialSection() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-intro">
          <div className="badge-tag">
            <MessageSquare size={13} />
            <span>Client References</span>
          </div>
          <h2 className="section-h2">What Enterprise Partners Say</h2>
          <p>
            Trusted by top multinational pharmaceutical formulations and technology leaders across India.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item, idx) => (
            <div key={idx} className="testimonial-card">
              <div>
                <Quote size={24} color="var(--accent)" style={{ marginBottom: '1rem', opacity: 0.8 }} />
                <p className="test-quote">
                  "{item.quote}"
                </p>
              </div>

              <div className="test-author-group">
                <div>
                  <div className="test-name">{item.author}</div>
                  <div className="test-company">{item.company}</div>
                </div>

                <div className="test-badge">
                  {item.badge}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
