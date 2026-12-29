import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Plus, FileDown, MessageCircle } from 'lucide-react';
import { COMPANY, CATEGORIES, PRODUCTS } from '../data/hospiraData';
import { HsaLogo } from './Logo';
import { LANDING_CONFIGS } from '../pages/LandingGuidePage';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-bg-overlay" />
      <div className="container footer-inner">
        <div className="footer-grid">
          {/* Column 1: Contact & Location Pills */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '18px',
              }}
            >
              <HsaLogo size={42} />
              <div>
                <div style={{ fontWeight: 800, color: '#ffffff', fontSize: '1.05rem' }}>
                  HOSPIRA STEEL &amp; ALLOY
                </div>
                <div style={{ fontSize: '0.76rem', color: '#dca63c', fontWeight: 600 }}>
                  EST. 2006 · VISAKHAPATNAM
                </div>
              </div>
            </div>

            <h4 className="footer-heading">Contact Us</h4>
            <a href={`mailto:${COMPANY.email}`} className="footer-pill-card">
              <Mail size={16} color="#dca63c" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{COMPANY.email}</span>
            </a>
            <a href="tel:+917013361790" className="footer-pill-card">
              <Phone size={16} color="#dca63c" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{COMPANY.primaryPhone} (Head Office — Dinesh)</span>
            </a>
            <a href="tel:+919885121388" className="footer-pill-card">
              <Phone size={16} color="#dca63c" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{COMPANY.secondaryPhone} (Bulk &amp; Alloy Quotes)</span>
            </a>

            <h4 className="footer-heading" style={{ marginTop: '18px' }}>
              Our Locations
            </h4>
            <div className="footer-pill-card">
              <MapPin size={16} color="#dca63c" style={{ flexShrink: 0, marginTop: 3 }} />
              <span>{COMPANY.headOffice}</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-outline-gold"
                style={{ padding: '7px 14px', fontSize: '0.82rem' }}
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
              <a
                href="/Hospira-Steel-Alloy-Catalog.pdf"
                download
                className="btn-outline-gold"
                style={{ padding: '7px 14px', fontSize: '0.82rem' }}
              >
                <FileDown size={15} />
                PDF Catalog
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links" style={{ marginBottom: 14 }}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/certifications">Certifications &amp; PMI</Link></li>
              <li><Link to="/branches">Branches &amp; Plants</Link></li>
              <li><Link to="/catalogues">Download Catalogue</Link></li>
              <li><Link to="/blogs">Technical Insights</Link></li>
              <li><Link to="/faqs">FAQ&apos;s</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/contact">Contact us</Link></li>
            </ul>
            <h5
              style={{
                color: '#dca63c',
                fontSize: '0.86rem',
                fontWeight: 700,
                margin: '14px 0 8px',
              }}
            >
              Product Guides (Vizag)
            </h5>
            <ul
              className="footer-links"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '6px 12px',
                fontSize: '0.8rem',
              }}
            >
              {Object.entries(LANDING_CONFIGS).map(([slug, cfg]) => (
                <li key={slug}>
                  <Link to={`/${slug}`}>{cfg.breadcrumb}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/products?category=${encodeURIComponent(cat.filterKey)}`}>
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/products?category=Electropolish%20Pipes">
                  Sanitary Electropolished Tubes
                </Link>
              </li>
              <li>
                <Link to="/products?category=Wires">
                  SS Wires, Coils &amp; Fasteners
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Featured Products */}
          <div>
            <h4 className="footer-heading">Products</h4>
            <ul className="footer-links" style={{ marginBottom: '18px' }}>
              {PRODUCTS.slice(0, 8).map((prod) => (
                <li key={prod.slug}>
                  <Link to={`/products/${prod.slug}`}>{prod.name}</Link>
                </li>
              ))}
            </ul>
            <Link
              to="/products"
              className="btn-outline-gold"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <Plus size={15} />
              View More
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; 2006 – 2026. HOSPIRA STEEL &amp; ALLOY ({COMPANY.domain}) · GSTIN: {COMPANY.gstin} ·{' '}
            {COMPANY.udyam}
          </div>
          <div style={{ display: 'flex', gap: '18px' }}>
            <Link to="/certifications">Quality Charter</Link>
            <Link to="/contact">Procurement Desk</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
