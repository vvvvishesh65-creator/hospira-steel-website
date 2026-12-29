import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  Menu,
  X,
  Home,
  Package,
  MessageCircle,
  PhoneCall,
  MapPin,
} from 'lucide-react';
import { COMPANY } from '../data/hospiraData';
import { HsaLogo } from './Logo';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/products', label: 'Products' },
  { to: '/certifications', label: 'Certification' },
  { to: '/branches', label: 'Branches' },
  { to: '/catalogues', label: 'Download Catalogue' },
  { to: '/contact', label: 'Contact us' },
];

export default function Header({ onOpenQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="top-bar-fusion">
          <div className="container top-bar-inner">
            <div className="top-bar-left">
              <a href="tel:+917013361790" className="top-bar-item">
                <Phone size={14} />
                <span>{COMPANY.primaryPhone}</span>
              </a>
              <span className="top-bar-divider" />
              <a href={`mailto:${COMPANY.email}`} className="top-bar-item">
                <Mail size={14} />
                <span>{COMPANY.email}</span>
              </a>
            </div>
            <div className="top-bar-right">
              <span className="top-bar-badge">
                Old Gajuwaka, Visakhapatnam · Est. {COMPANY.established}
              </span>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="top-bar-item"
              >
                <MessageCircle size={14} />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>

        <nav className="navbar-fusion" aria-label="Main navigation">
          <div className="container navbar-inner">
            <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
              <HsaLogo size={46} />
              <div className="brand-text">
                <span className="brand-name">HOSPIRA STEEL &amp; ALLOY</span>
                <span className="brand-sub">The Zeal of Stainless Steel</span>
              </div>
            </Link>

            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn-gold nav-cta-desktop"
              style={{ padding: '10px 20px', fontSize: '0.88rem' }}
              onClick={() => onOpenQuote('General Stainless Steel Enquiry')}
            >
              Get Quote
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div
            style={{
              background: '#ffffff',
              borderTop: '1px solid #e5e8f0',
              padding: '16px 24px 22px',
              boxShadow: '0 16px 32px rgba(6,9,36,0.14)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  style={({ isActive }) => ({
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: isActive ? '#c48d24' : '#0d0f54',
                    padding: '6px 0',
                    borderBottom: '1px solid #f0f2f8',
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                className="btn-gold"
                style={{ marginTop: '6px' }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote('General Stainless Steel Enquiry');
                }}
              >
                Request Custom Quote
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation (<680px) */}
      <nav className="mobile-bottom-nav" aria-label="Mobile quick actions">
        <Link to="/" className="mobile-nav-item">
          <Home size={18} color="#0d0f54" />
          <span>Home</span>
        </Link>
        <a
          href={COMPANY.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mobile-nav-item"
        >
          <MessageCircle size={18} color="#25d366" />
          <span>WhatsApp</span>
        </a>
        <a href="tel:+917013361790" className="mobile-nav-item">
          <PhoneCall size={18} color="#1849c6" />
          <span>Call</span>
        </a>
        <Link to="/products" className="mobile-nav-item">
          <Package size={18} color="#c48d24" />
          <span>Products</span>
        </Link>
        <Link to="/contact" className="mobile-nav-item">
          <MapPin size={18} color="#0d0f54" />
          <span>Contact</span>
        </Link>
      </nav>
    </>
  );
}
