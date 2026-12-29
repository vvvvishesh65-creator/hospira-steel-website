import React from 'react';
import { MapPin, ExternalLink, Phone, Clock } from 'lucide-react';
import { COMPANY } from '../data/hospiraData';

export default function GoogleMapSection() {
  const googleMapsLink = 'https://share.google/CkOqzlOF5RreT87a1';
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    'Hospira Steel & Alloy, Old Gajuwaka, Visakhapatnam, Andhra Pradesh 530026'
  )}&z=16&output=embed`;

  return (
    <section className="section-navy" aria-label="Google Map location">
      <div className="container">
        <h2 className="gradient-title section-heading">Find Us on Google Maps</h2>
        <p className="section-sub">
          Visit our Head Office &amp; Stockyard in Old Gajuwaka, Visakhapatnam — 0.1 km from NH-16
          and 12.5 km from Visakhapatnam Seaport.
        </p>

        <div
          style={{
            background: '#ffffff',
            color: '#10142c',
            borderRadius: 18,
            padding: 20,
            boxShadow: '0 16px 36px rgba(6,9,36,0.28)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              marginBottom: 16,
              paddingBottom: 14,
              borderBottom: '1px solid #e5e8f0',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <MapPin size={20} color="#c48d24" style={{ flexShrink: 0, marginTop: 3 }} />
              <div>
                <div style={{ fontWeight: 800, color: '#0d0f54', fontSize: '1.05rem' }}>
                  Hospira Steel &amp; Alloy — Head Office
                </div>
                <div style={{ fontSize: '0.9rem', color: '#5a607a' }}>{COMPANY.headOffice}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                href="tel:+917013361790"
                className="btn-outline-gold"
                style={{ padding: '9px 16px', fontSize: '0.86rem' }}
              >
                <Phone size={15} />
                {COMPANY.primaryPhone}
              </a>
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noreferrer"
                className="btn-gold"
                style={{ padding: '9px 18px', fontSize: '0.86rem' }}
              >
                Open in Google Maps
                <ExternalLink size={15} />
              </a>
            </div>
          </div>

          <div
            style={{
              borderRadius: 14,
              overflow: 'hidden',
              border: '1px solid #e5e8f0',
              background: '#eef2fb',
              height: 360,
            }}
          >
            <iframe
              title="Hospira Steel & Alloy Visakhapatnam Google Map"
              src={embedSrc}
              width="100%"
              height="360"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div
            style={{
              marginTop: 12,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 18,
              fontSize: '0.86rem',
              color: '#0d0f54',
              fontWeight: 600,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Clock size={15} color="#c48d24" />
              Mon–Fri: 09:00 AM – 06:00 PM · Sat: 09:00 AM – 04:00 PM
            </span>
            <span>Branch: {COMPANY.branchOffice}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
