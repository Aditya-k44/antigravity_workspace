import { Phone, Mail, MapPin, Clock, MessageSquare, Building2, X, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/productsData';

export default function ContactSection({ selectedProduct, onClearSelectedProduct }) {
  // Generate customized WhatsApp query text
  const getWhatsAppMessage = (personName) => {
    if (selectedProduct) {
      return `Hello ${personName}, I would like to enquire about ${selectedProduct.title} (${selectedProduct.tag}) from Renuka Enterprises. Please share technical specifications and quotation.`;
    }
    return `Hello ${personName}, I would like to enquire about industrial products and services from Renuka Enterprises.`;
  };

  const getEmailSubject = () => {
    if (selectedProduct) {
      return `Product Enquiry: ${selectedProduct.title} - Renuka Enterprises`;
    }
    return `Enquiry for Renuka Enterprises (MIDC Waluj)`;
  };

  const getEmailBody = () => {
    if (selectedProduct) {
      return `Hello Amol & Chetan,\n\nI am interested in receiving technical specifications and a quotation for:\n- Product: ${selectedProduct.title}\n- Category: ${selectedProduct.category}\n- Specs: ${selectedProduct.specs}\n\nPlease contact me back with details.\n\nBest Regards,`;
    }
    return `Hello Amol & Chetan,\n\nPlease share your product catalog and quotation for our plant requirements.\n\nBest Regards,`;
  };

  return (
    <section className="section contact-section-clean" id="contact">
      <div className="container">
        <div className="section-intro">
          <div className="badge-tag">
            <Building2 size={13} />
            <span>Direct Communication</span>
          </div>
          <h2 className="section-h2">Contact Renuka Enterprises</h2>
          <p>
            Connect directly with our managing partners for technical drawings, component pricing, and factory visits.
          </p>
        </div>

        {/* Selected Product Enquiry Context Banner */}
        {selectedProduct && (
          <div className="enquiry-callout-banner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <CheckCircle2 size={18} color="var(--accent)" />
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Enquiring about:</span>{' '}
                <strong style={{ fontSize: '0.95rem', color: 'var(--text-main)' }}>
                  {selectedProduct.title}
                </strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--accent)', marginLeft: '0.5rem' }}>
                  ({selectedProduct.category})
                </span>
              </div>
            </div>

            <button
              onClick={onClearSelectedProduct}
              className="btn btn-sm btn-secondary"
              style={{ borderRadius: 'var(--radius-pill)', gap: '0.3rem', padding: '0.3rem 0.75rem', fontSize: '0.75rem' }}
            >
              <span>Clear selection</span>
              <X size={13} />
            </button>
          </div>
        )}

        <div className="contact-cards-grid">
          {/* Managing Partners Contact Card */}
          <div className="exec-contacts-card">
            <div>
              <div style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--accent)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '1.25rem'
              }}>
                Key Executive Contacts
              </div>

              {COMPANY_INFO.contacts.map((contact, idx) => {
                const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(getWhatsAppMessage(contact.name))}`;

                return (
                  <div key={idx} className="exec-item">
                    <div>
                      <h3 className="exec-name">{contact.name}</h3>
                      <div className="exec-role">{contact.role}</div>
                      <div style={{ marginTop: '0.5rem' }}>
                        <a
                          href={`tel:${contact.tel}`}
                          style={{
                            fontSize: '1.15rem',
                            fontWeight: 800,
                            color: 'var(--text-main)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem'
                          }}
                        >
                          <Phone size={16} color="var(--accent)" />
                          <span>{contact.phone}</span>
                        </a>
                      </div>
                    </div>

                    <div className="exec-actions">
                      <a
                        href={`tel:${contact.tel}`}
                        className="btn btn-sm btn-primary btn-pill"
                        title="Call directly"
                      >
                        <Phone size={13} />
                        <span>Call Now</span>
                      </a>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-secondary btn-pill"
                        title="Chat on WhatsApp"
                      >
                        <MessageSquare size={13} />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Office Location & Email Details */}
          <div className="office-card">
            <div className="office-info-item">
              <div className="office-icon-wrap">
                <MapPin size={22} />
              </div>
              <div>
                <div className="contact-kicker">Works & Plant Location</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>
                  {COMPANY_INFO.location}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {COMPANY_INFO.fullAddress}
                </div>
              </div>
            </div>

            <div className="office-info-item">
              <div className="office-icon-wrap">
                <Mail size={22} />
              </div>
              <div>
                <div className="contact-kicker">Official Email Desks</div>
                <div style={{ fontSize: '0.98rem', fontWeight: 700, marginTop: '0.2rem' }}>
                  <a
                    href={`mailto:${COMPANY_INFO.salesEmail}?subject=${encodeURIComponent(getEmailSubject())}&body=${encodeURIComponent(getEmailBody())}`}
                    style={{ color: 'var(--text-main)' }}
                  >
                    {COMPANY_INFO.salesEmail}
                  </a>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}> (Sales & RFQ)</span>
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  <a
                    href={`mailto:${COMPANY_INFO.infoEmail}?subject=${encodeURIComponent(getEmailSubject())}&body=${encodeURIComponent(getEmailBody())}`}
                  >
                    {COMPANY_INFO.infoEmail}
                  </a>
                </div>
              </div>
            </div>

            <div className="office-info-item">
              <div className="office-icon-wrap">
                <Clock size={22} />
              </div>
              <div>
                <div className="contact-kicker">Operational Timings</div>
                <div style={{ fontSize: '0.92rem', color: 'var(--text-main)', fontWeight: 600, marginTop: '0.2rem' }}>
                  {COMPANY_INFO.workingHours}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
