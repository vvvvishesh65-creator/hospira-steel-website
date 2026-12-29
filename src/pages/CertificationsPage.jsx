import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileCheck2 } from 'lucide-react';
import { CERTIFICATIONS } from '../data/hospiraData';

export default function CertificationsPage({ onOpenQuote }) {
  return (
    <div>
      <section className="subpage-banner-blue">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Certifications &amp; Quality Assurance
          </div>
          <h1 className="subpage-title">Certifications &amp; Compliance</h1>
          <p style={{ margin: 0, maxWidth: 680, color: 'rgba(255,255,255,0.88)' }}>
            ISO 9001:2015, EN 10204 3.1/3.2 Mill Test Certificates, 100% PMI verification, and BHEL
            / PSU approvals.
          </p>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <div className="grid-3">
            {CERTIFICATIONS.map((c) => (
              <article key={c.code} className="testimonial-card">
                <div className="quote-circle">
                  <ShieldCheck size={22} />
                </div>
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    color: '#c48d24',
                    letterSpacing: '0.08em',
                  }}
                >
                  {c.code}
                </span>
                <h3 style={{ margin: '6px 0 10px', color: '#0d0f54', fontSize: '1.15rem' }}>
                  {c.title}
                </h3>
                <p style={{ margin: 0, color: '#5a607a', fontSize: '0.94rem' }}>{c.detail}</p>
              </article>
            ))}
          </div>

          <div
            style={{
              marginTop: 42,
              background: '#0d0f54',
              color: '#ffffff',
              borderRadius: 18,
              padding: '32px 28px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  color: '#dca63c',
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                <FileCheck2 size={18} />
                MTC &amp; Inspection Desk: +91 9618821088 / +91 9885121388
              </div>
              <h3 style={{ margin: 0, fontSize: '1.35rem' }}>
                Need Sample MTCs or Third-Party Inspection (TUV / SGS / Lloyds)?
              </h3>
            </div>
            <button
              type="button"
              className="btn-gold"
              onClick={() => onOpenQuote('MTC & Third-Party Inspection Enquiry')}
            >
              Request Compliance Dossier
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
