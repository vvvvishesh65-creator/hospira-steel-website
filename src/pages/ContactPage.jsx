import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { COMPANY } from '../data/hospiraData';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const whatsappText = `Hello Hospira Steel & Alloy, my name is ${form.name || 'Client'} (${form.company || 'Company'}). Phone: ${form.phone}. Email: ${form.email}. Enquiry: ${form.message}`;

  return (
    <div>
      <section className="subpage-banner-blue">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Contact Us
          </div>
          <h1 className="subpage-title">Contact Hospira Steel &amp; Alloy</h1>
          <p style={{ margin: 0, maxWidth: 680, color: 'rgba(255,255,255,0.88)' }}>
            Reach our Old Gajuwaka, Visakhapatnam head office, direct procurement desks, or MTC &amp;
            port logistics coordinators.
          </p>
        </div>
      </section>

      <section className="section-offwhite">
        <div className="container">
          {/* 3 Top Contact Cards (matching pipestubesindia.com/Home/Contact) */}
          <div className="grid-3" style={{ marginBottom: 36 }}>
            <div className="testimonial-card">
              <div className="quote-circle">
                <MapPin size={20} />
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: '#c48d24',
                  marginBottom: 6,
                }}
              >
                VISIT OFFICE
              </div>
              <h3 style={{ margin: '0 0 8px', color: '#0d0f54', fontSize: '1.08rem' }}>
                Visakhapatnam Head Office
              </h3>
              <p style={{ margin: '0 0 8px', fontSize: '0.9rem', color: '#5a607a' }}>
                {COMPANY.headOffice}
              </p>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#0d0f54', fontWeight: 600 }}>
                Branch: {COMPANY.branchOffice}
              </p>
            </div>

            <div className="testimonial-card">
              <div className="quote-circle">
                <Phone size={20} />
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: '#c48d24',
                  marginBottom: 6,
                }}
              >
                CALL EXPERTS
              </div>
              <h3 style={{ margin: '0 0 10px', color: '#0d0f54', fontSize: '1.08rem' }}>
                Direct Procurement Lines
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {COMPANY.phoneDesks.map((d) => (
                  <a
                    key={d.phone}
                    href={`tel:${d.tel}`}
                    style={{ fontSize: '0.88rem', color: '#0d0f54', fontWeight: 600 }}
                  >
                    {d.phone}{' '}
                    <span style={{ fontWeight: 400, color: '#5a607a' }}>— {d.desk}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="testimonial-card">
              <div className="quote-circle">
                <Mail size={20} />
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: '#c48d24',
                  marginBottom: 6,
                }}
              >
                EMAIL &amp; HOURS
              </div>
              <h3 style={{ margin: '0 0 8px', color: '#0d0f54', fontSize: '1.08rem' }}>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                {COMPANY.hours.map((h) => (
                  <div
                    key={h.days}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.84rem',
                      color: '#5a607a',
                      gap: 8,
                    }}
                  >
                    <span style={{ fontWeight: 600, color: '#0d0f54' }}>{h.days}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2-Column Send a Message + Map */}
          <div className="grid-2">
            <div
              style={{
                background: '#ffffff',
                borderRadius: 18,
                padding: '30px 28px',
                boxShadow: '0 10px 28px rgba(13,15,84,0.08)',
              }}
            >
              <h2 style={{ margin: '0 0 6px', color: '#0d0f54', fontSize: '1.55rem' }}>
                Send a Message
              </h2>
              <p style={{ margin: '0 0 22px', color: '#5a607a', fontSize: '0.94rem' }}>
                Share pipe sizes, ASTM grades, or sheet/valve quantities for a 24-hour quotation.
              </p>

              {sent ? (
                <div style={{ padding: '24px 0', textAlign: 'center' }}>
                  <CheckCircle2 size={48} color="#2bb5a0" style={{ margin: '0 auto 12px' }} />
                  <h3 style={{ margin: '0 0 8px', color: '#0d0f54' }}>
                    Message Ready for Dispatch
                  </h3>
                  <p style={{ color: '#5a607a', marginBottom: 18 }}>
                    Thank you{form.name ? `, ${form.name}` : ''}. Click below to transmit directly to
                    our Old Gajuwaka WhatsApp desk or email client.
                  </p>
                  <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a
                      href={`https://wa.me/917013361790?text=${encodeURIComponent(whatsappText)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold"
                      style={{ background: '#25d366', borderColor: '#25d366' }}
                    >
                      <MessageCircle size={18} />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn-outline-gold"
                      onClick={() => setSent(false)}
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="form-grid">
                  <div className="form-field">
                    <label htmlFor="c-name">Name *</label>
                    <input
                      id="c-name"
                      required
                      className="form-input"
                      placeholder="Full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="c-email">Email *</label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      className="form-input"
                      placeholder="email@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="c-phone">Phone Number *</label>
                    <input
                      id="c-phone"
                      required
                      className="form-input"
                      placeholder="+91 ..."
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="c-subject">Company / Subject</label>
                    <input
                      id="c-subject"
                      className="form-input"
                      placeholder="Company or RFQ subject"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <label htmlFor="c-msg">Message *</label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      required
                      className="form-input"
                      placeholder="Required product, grade (SS 304/316L/Duplex), schedule, and delivery destination..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <button type="submit" className="btn-gold btn-gold-block">
                      <Send size={16} />
                      Launch Conversation
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Map Card */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: 18,
                padding: '30px 28px',
                boxShadow: '0 10px 28px rgba(13,15,84,0.08)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginBottom: 14,
                }}
              >
                <div>
                  <h2 style={{ margin: '0 0 4px', color: '#0d0f54', fontSize: '1.55rem' }}>
                    Find Us on Map
                  </h2>
                  <div style={{ fontSize: '0.88rem', color: '#5a607a' }}>
                    Old Gajuwaka, NH-5, Visakhapatnam (17.6868° N, 83.2185° E)
                  </div>
                </div>
                <a
                  href="https://share.google/CkOqzlOF5RreT87a1"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-gold"
                  style={{ padding: '8px 14px', fontSize: '0.82rem', whiteSpace: 'nowrap', flexShrink: 0 }}
                >
                  Open Maps <ExternalLink size={14} />
                </a>
              </div>

              <div
                style={{
                  flex: 1,
                  minHeight: 280,
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid #d9dfef',
                  background: 'linear-gradient(145deg, #0d0f54 0%, #162075 100%)',
                  color: '#ffffff',
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <svg
                  viewBox="0 0 480 220"
                  style={{ width: '100%', height: 195, borderRadius: 10, background: '#090c3d' }}
                  aria-label="Visakhapatnam NH-5 Old Gajuwaka Logistics Corridor Map"
                >
                  <defs>
                    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="480" height="220" fill="url(#grid)" />
                  {/* Coastal Bay of Bengal */}
                  <path
                    d="M360,0 C395,55 415,120 440,220 L480,220 L480,0 Z"
                    fill="rgba(43,181,160,0.18)"
                  />
                  <text x="415" y="130" fill="#7ce2d3" fontSize="10" fontWeight="600">
                    Bay of Bengal
                  </text>
                  {/* NH-5 / NH-16 Highway Corridor */}
                  <path
                    d="M20,165 Q160,120 270,115 T410,60"
                    fill="none"
                    stroke="#dca63c"
                    strokeWidth="4"
                    strokeDasharray="6 4"
                  />
                  <text x="36" y="186" fill="#f6d58e" fontSize="10" fontWeight="700">
                    NH-16 / NH-5 Corridor (0.1 KM)
                  </text>
                  {/* Vizag Seaport Node */}
                  <circle cx="380" cy="145" r="7" fill="#2bb5a0" />
                  <text x="295" y="172" fill="#ffffff" fontSize="10" fontWeight="600">
                    Visakhapatnam Seaport (12.5 KM)
                  </text>
                  {/* Branch Office Pin */}
                  <circle cx="245" cy="116" r="6" fill="#ffffff" stroke="#dca63c" strokeWidth="2.5" />
                  <text x="195" y="142" fill="rgba(255,255,255,0.85)" fontSize="9.5">
                    Branch: Opp. Varun Bajaj
                  </text>
                  {/* Head Office Pin */}
                  <circle cx="175" cy="112" r="14" fill="rgba(220,166,60,0.24)" />
                  <circle cx="175" cy="112" r="7" fill="#dca63c" stroke="#ffffff" strokeWidth="2" />
                  <rect x="65" y="34" width="225" height="44" rx="8" fill="#ffffff" />
                  <text x="77" y="53" fill="#0d0f54" fontSize="11" fontWeight="800">
                    Hospira Steel &amp; Alloy HQ
                  </text>
                  <text x="77" y="68" fill="#5a607a" fontSize="9.5" fontWeight="600">
                    Panthulugarimeda, Old Gajuwaka · 530026
                  </text>
                </svg>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 10,
                    marginTop: 12,
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.88)',
                  }}
                >
                  <span
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      padding: '5px 10px',
                      borderRadius: 999,
                    }}
                  >
                    Head Office: 8-6-45, Opp. Westside Showroom
                  </span>
                  <span
                    style={{
                      background: 'rgba(220,166,60,0.22)',
                      color: '#f6d58e',
                      padding: '5px 10px',
                      borderRadius: 999,
                      fontWeight: 600,
                    }}
                  >
                    GPS: 17.6868° N, 83.2185° E
                  </span>
                </div>
              </div>

              <div
                style={{
                  marginTop: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.85rem',
                  color: '#0d0f54',
                  fontWeight: 600,
                }}
              >
                <Clock size={16} color="#c48d24" />
                NH-16 Access: 0.1 km · Visakhapatnam Seaport: 12.5 km · AP Hub: Vijayawada
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
