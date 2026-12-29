import React from 'react';
import { Link } from 'react-router-dom';
import { FileDown, Eye, CheckCircle2 } from 'lucide-react';

const GRADE_MATRIX = [
  {
    family: 'Austenitic Stainless Steel',
    grades: 'SS 304, 304L, 304H, 309, 310, 316, 316L, 316Ti, 317L, 321, 347, 904L',
    standards: 'ASTM A312 / A213 / A240 / A269 / A270 / A403 / A182',
  },
  {
    family: 'Duplex & Super Duplex',
    grades: 'UNS S31803 / S32205 (F51), Super Duplex UNS S32750 / S32760 (F53 / F55)',
    standards: 'ASTM A790 / A789 / A182 / A240',
  },
  {
    family: 'Carbon & Low-Temp Steel',
    grades: 'ASTM A53 Gr. B, A106 Gr. B, API 5L Gr. B – X70, A333 Gr. 3/6, A105, A350 LF2/LF3',
    standards: 'ASME B36.10M / A234 WPB / A420 WPL6 / MSS SP-75',
  },
  {
    family: 'Alloy & High-Temp Steel',
    grades: 'ASTM A335 Gr. P1, P5, P9, P11, P22, P91 · Forged F1–F91',
    standards: 'ASTM A335 / A234 WP / A182',
  },
  {
    family: 'Nickel & Non-Ferrous Alloys',
    grades: 'Inconel (600, 625, 800, 825), Monel, Hastelloy, Alloy 20, Titanium, Copper, Brass',
    standards: 'ASTM B167 / B444 / B564 / B338',
  },
];

export default function CataloguesPage({ onOpenQuote }) {
  return (
    <div>
      <section className="subpage-banner-navy">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Download Catalogue
          </div>
          <h1 className="subpage-title" style={{ color: '#dca63c' }}>
            Catalogues
          </h1>
          <p style={{ margin: 0, maxWidth: 680, color: 'rgba(255,255,255,0.85)' }}>
            Download the official Hospira Steel &amp; Alloy technical product brochure (PDF) and
            explore our ready-stock grade reference matrix.
          </p>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <div
            style={{
              background: '#0d0f54',
              color: '#ffffff',
              borderRadius: 20,
              padding: '34px 30px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
              marginBottom: 42,
              boxShadow: '0 16px 36px rgba(13,15,84,0.18)',
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <span
                style={{
                  background: 'rgba(220,166,60,0.2)',
                  color: '#dca63c',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  padding: '5px 12px',
                  borderRadius: 999,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                OFFICIAL BROCHURE · PDF (2.4 MB)
              </span>
              <h2
                style={{
                  marginTop: 12,
                  marginBottom: 14,
                  fontSize: '1.9rem',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  background: 'linear-gradient(90deg, #dca63c 0%, #6fc285 52%, #2bb5a0 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Hospira Steel &amp; Alloy — Complete Product Catalog
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.84)', margin: '0 0 14px' }}>
                Includes dimensional charts, schedule wall thickness tables (Sch 5S to XXS),
                flange pressure ratings (150# to 2500#), forged fittings, industrial valves, and PVD
                architectural profiles.
              </p>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.88rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={16} color="#2bb5a0" /> ASME / ASTM Dimensional Data
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={16} color="#2bb5a0" /> Vizag Stockyard Grades
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 230 }}>
              <a
                href="/Hospira-Steel-Alloy-Catalog.pdf"
                download="Hospira-Steel-Alloy-Catalog.pdf"
                className="btn-gold"
              >
                <FileDown size={18} />
                Download PDF Catalog
              </a>
              <a
                href="/Hospira-Steel-Alloy-Catalog.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-outline-gold"
              >
                <Eye size={17} />
                Preview in Browser
              </a>
            </div>
          </div>

          <h2 className="gradient-title section-heading">Material &amp; Grade Matrix</h2>
          <p className="section-sub section-sub-dark" style={{ marginBottom: 28 }}>
            Standard stocked alloy families available for immediate dispatch or cut-to-length
            processing from Visakhapatnam.
          </p>

          <div style={{ overflowX: 'auto' }}>
            <table className="spec-table">
              <thead>
                <tr>
                  <th style={{ width: '26%' }}>Alloy Family</th>
                  <th style={{ width: '44%' }}>Stocked Grades</th>
                  <th style={{ width: '30%' }}>Applicable Standards</th>
                </tr>
              </thead>
              <tbody>
                {GRADE_MATRIX.map((row) => (
                  <tr key={row.family}>
                    <td style={{ fontWeight: 700, color: '#0d0f54' }}>{row.family}</td>
                    <td>{row.grades}</td>
                    <td style={{ color: '#5a607a' }}>{row.standards}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-center-cta">
            <button
              type="button"
              className="btn-gold"
              onClick={() => onOpenQuote('Custom Grade / Mill Allocation')}
            >
              Request Custom Grade Pricing
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
