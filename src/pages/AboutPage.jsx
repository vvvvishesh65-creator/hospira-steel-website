import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck, Truck, Layers, ArrowRight } from 'lucide-react';
import { COMPANY, MILL_PARTNERS, TRUSTED_GIANTS, GALLERY_PHOTOS } from '../data/hospiraData';
import GoogleMapSection from '../components/GoogleMapSection';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Zero-Compromise Quality & PMI',
    desc: 'Every lot undergoes 100% Positive Material Identification (PMI), NABL ISO-17025 testing, and ships with EN 10204 3.1 / 3.2 Mill Test Certificates.',
  },
  {
    icon: Layers,
    title: '+/- 0.05 mm Precision Processing',
    desc: '150,000+ MT annual laser-aligned slitting, shearing, cut-to-length pipe sizing, and architectural SS PVD glass railing fabrication.',
  },
  {
    icon: Truck,
    title: 'Port-Proximate Impact Logistics',
    desc: 'Strategically positioned 0.1 km from NH-16 and 12.5 km from Visakhapatnam Seaport with dedicated fleet and container stuffing capability.',
  },
  {
    icon: Award,
    title: 'Mill Allocation & Price Protection',
    desc: '50,000+ TN annual allocation across Jindal Stainless (JSL), Ratnamani, Apex, Rinku, and SAIL safeguards industrial project budgets.',
  },
];

export default function AboutPage({ onOpenQuote }) {
  return (
    <div>
      <section className="subpage-banner-blue">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / About Us
          </div>
          <h1 className="subpage-title">About Hospira Steel &amp; Alloy</h1>
          <p style={{ margin: 0, maxWidth: 680, color: 'rgba(255,255,255,0.88)' }}>
            Two decades of metallurgical integrity, structural precision, and industrial alloy
            supply in Visakhapatnam since September 2006.
          </p>
        </div>
      </section>

      <section className="section-navy">
        <div className="container">
          <div
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 20,
              padding: '36px 32px',
            }}
          >
            <div className="about-grid">
              <div>
                <span
                  style={{
                    color: '#dca63c',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  WHO WE ARE · OUR STORY
                </span>
                <h2 className="gradient-title section-heading-left" style={{ marginTop: 8 }}>
                  Built for Pure Industrial Prestige
                </h2>
                <p className="about-body">
                  Established in September 2006 by Founder &amp; CEO{' '}
                  <strong>{COMPANY.founder}</strong>, Hospira Steel &amp; Alloy operates from Old
                  Gajuwaka, Visakhapatnam (sspipesvizag.in) as a trusted stockist, processor, and
                  pan-India supplier of stainless steel, duplex, carbon, alloy, and non-ferrous
                  industrial metals.
                </p>
                <p className="about-body">
                  Serving petrochemical refineries, marine shipyards, thermal power stations, BHEL
                  and defense contractors, pharmaceutical formulation units, and architectural
                  developments, we combine deep ready inventory with rapid Andhra Pradesh and
                  national dispatch.
                </p>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
                  <Link to="/products" className="btn-gold">
                    Explore 12 Product Lines <ArrowRight size={17} />
                  </Link>
                  <button
                    type="button"
                    className="btn-outline-gold"
                    onClick={() => onOpenQuote('Corporate / Bulk Alloy Supply')}
                  >
                    Connect with Procurement Desk
                  </button>
                </div>
              </div>

              <div className="grid-2" style={{ gap: 16 }}>
                {[
                  { v: '20+', l: 'Years Experience (Est. 2006)' },
                  { v: '500+', l: 'Precision Products Stocked' },
                  { v: '10,000+', l: 'Industrial Deliveries' },
                  { v: '150,000+ MT', l: 'Annual Shearing Capacity' },
                  { v: '+/- 0.05 mm', l: 'Laser-Aligned Tolerance' },
                  { v: '50,000+ TN', l: 'Annual Mill Allocation' },
                ].map((k) => (
                  <div
                    key={k.l}
                    style={{
                      background: '#ffffff',
                      color: '#0d0f54',
                      borderRadius: 14,
                      padding: '20px 18px',
                    }}
                  >
                    <div style={{ fontSize: '1.55rem', fontWeight: 800, color: '#c48d24' }}>
                      {k.v}
                    </div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#5a607a' }}>
                      {k.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <h2 className="gradient-title section-heading">Four Pillars of Integrity</h2>
          <p className="section-sub section-sub-dark">
            The Hospira Standard uniting mill-direct sourcing, NABL testing, and Visakhapatnam port
            logistics.
          </p>

          <div className="grid-4">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="testimonial-card">
                  <div className="quote-circle">
                    <Icon size={20} />
                  </div>
                  <h3 style={{ margin: '0 0 8px', color: '#0d0f54', fontSize: '1.08rem' }}>
                    {p.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#5a607a' }}>{p.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="giants-bar" style={{ marginTop: 42 }}>
            <div className="giants-title">Authorized Mill Partners &amp; Industrial End-Users</div>
            <div className="giants-list">
              {[...MILL_PARTNERS.slice(0, 5), ...TRUSTED_GIANTS.slice(0, 5)].map((m) => (
                <span key={m} className="giant-item">
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* hospirasteel.com/about Detailed Sections */}
          <div style={{ marginTop: 46, display: 'grid', gap: 24 }}>
            <div className="testimonial-card" style={{ padding: '28px 26px' }}>
              <h3 style={{ margin: '0 0 12px', color: '#0d0f54', fontSize: '1.35rem' }}>
                Trusted Stainless Steel Material Pipe Dealers &amp; Supplier in Visakhapatnam
              </h3>
              <p style={{ color: '#5a607a', marginBottom: 12 }}>
                Hospira Steel &amp; Alloy is one of the trusted stainless steel pipe dealers in
                Visakhapatnam, established in September 2006 in Gajuwaka. As an authorised dealer of
                Jindal Stainless pipes and sheets, we supply seamless, ERW, and welded stainless
                steel pipes, tubes, sheets, plates, round bars, angles, channels, flanges, pipe
                fittings, valves, and fasteners. We stock grades SS 304, 304L, 316, 316L, 309/309S,
                310/310S, and 321/321H with Material Test Certificates (MTC) on request—serving
                industrial, pharma, chemical, fabrication, and infrastructure projects across
                Visakhapatnam, Gajuwaka, Parwada, Atchutapuram, Vizianagaram, Srikakulam,
                Kakinada, Andhra Pradesh, and India.
              </p>
              <p style={{ color: '#5a607a', margin: 0 }}>
                We also supply MS, GI, and CS carbon steel pipes, sheets, plates, fittings, and
                non-ferrous materials including aluminum, copper, and brass, backed by our
                experienced team in Old Gajuwaka.
              </p>
            </div>

            <div className="grid-2" style={{ gap: 24 }}>
              <div className="testimonial-card" style={{ padding: '24px' }}>
                <h3 style={{ margin: '0 0 12px', color: '#0d0f54', fontSize: '1.15rem' }}>
                  Our Product Range in Visakhapatnam
                </h3>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    color: '#5a607a',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '6px 14px',
                    fontSize: '0.9rem',
                  }}
                >
                  <li>Stainless Steel Pipe</li>
                  <li>Stainless Steel Tube</li>
                  <li>Stainless Steel Sheet</li>
                  <li>Stainless Steel Plate</li>
                  <li>SS Rod &amp; Round Bar</li>
                  <li>Stainless Steel Angle</li>
                  <li>Stainless Steel Channel</li>
                  <li>Stainless Steel Flange</li>
                  <li>SS Pipe Fittings</li>
                  <li>Stainless Steel Valve</li>
                  <li>Stainless Steel Fasteners</li>
                  <li>SS Wire &amp; Wire Mesh</li>
                </ul>
              </div>

              <div className="testimonial-card" style={{ padding: '24px' }}>
                <h3 style={{ margin: '0 0 12px', color: '#0d0f54', fontSize: '1.15rem' }}>
                  Why Choose Hospira Steel &amp; Alloy?
                </h3>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    color: '#5a607a',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    fontSize: '0.9rem',
                  }}
                >
                  <li>Nearly 20 years of industry experience (Est. Sept 2006)</li>
                  <li>Extensive range of SS 304, 304L, 316, 316L, 309, 310 &amp; 321 materials</li>
                  <li>Competitive, transparent quotations &amp; wholesale pricing</li>
                  <li>Material Test Certificates (MTC) &amp; documentation support</li>
                  <li>Dedicated service across Gajuwaka, Parwada, Atchutapuram &amp; Vizag</li>
                </ul>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 46 }}>
            <h2 className="gradient-title section-heading">
              Storefront &amp; Stockyard Photos
            </h2>
            <p className="section-sub section-sub-dark" style={{ marginBottom: 28 }}>
              GSTIN: {COMPANY.gstin} · MSME: {COMPANY.udyam}
            </p>
            <div className="grid-3">
              {GALLERY_PHOTOS.map((photo) => (
                <article key={photo.title} className="category-card" style={{ padding: 14 }}>
                  <div className="category-img-wrap" style={{ marginBottom: 12 }}>
                    <img src={photo.image} alt={photo.title} loading="lazy" />
                  </div>
                  <h3 className="category-title" style={{ fontSize: '1.02rem' }}>
                    {photo.title}
                  </h3>
                  <p className="category-sub" style={{ margin: 0 }}>
                    {photo.caption}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GoogleMapSection />
    </div>
  );
}
