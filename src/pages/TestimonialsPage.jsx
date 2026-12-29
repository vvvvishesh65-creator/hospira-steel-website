import React from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS, TRUSTED_GIANTS } from '../data/hospiraData';

export default function TestimonialsPage({ onOpenQuote }) {
  return (
    <div>
      <section className="subpage-banner-blue">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Testimonials
          </div>
          <h1 className="subpage-title">Client Testimonials</h1>
          <p style={{ margin: 0, maxWidth: 680, color: 'rgba(255,255,255,0.88)' }}>
            Feedback from EPC contractors, marine yards, pharma plants, and infrastructure
            builders across Visakhapatnam and India.
          </p>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: 42 }}>
            {TESTIMONIALS.map((t) => (
              <article key={t.id} className="testimonial-card">
                <div className="quote-circle">&rdquo;</div>
                <p className="testimonial-text" style={{ fontSize: '1.02rem' }}>
                  {t.quote}
                </p>
                <div className="testimonial-footer">
                  <div>
                    <div style={{ fontWeight: 700, color: '#0d0f54' }}>{t.name}</div>
                    <div style={{ fontSize: '0.84rem', color: '#5a607a' }}>{t.company}</div>
                  </div>
                  <span className="google-badge">G</span>
                </div>
              </article>
            ))}
          </div>

          <div className="giants-bar">
            <div className="giants-title">Trusted Across Industrial Sectors Including</div>
            <div className="giants-list">
              {TRUSTED_GIANTS.map((brand) => (
                <span key={brand} className="giant-item">
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="section-center-cta">
            <button
              type="button"
              className="btn-gold"
              onClick={() => onOpenQuote('New Project Supply Enquiry')}
            >
              Partner With Hospira Steel &amp; Alloy
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
