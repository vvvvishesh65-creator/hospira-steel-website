import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, ShieldCheck, FileDown } from 'lucide-react';
import { PRODUCTS, PRODUCT_PRICES, MILL_PARTNERS } from '../data/hospiraData';

export default function ProductDetailPage({ onOpenQuote }) {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div>
      <section className="subpage-banner-blue">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / <Link to="/products">Products</Link> / {product.name}
          </div>
          <h1 className="subpage-title">{product.name}</h1>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.88)' }}>
            {product.category} · {product.badgeSpec}
          </p>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <Link
            to="/products"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: '#0d0f54',
              fontWeight: 600,
              marginBottom: 24,
            }}
          >
            <ArrowLeft size={16} /> Back to All Products
          </Link>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: 36,
              alignItems: 'start',
            }}
          >
            {/* Left Image + Enquiry Now CTA (pipestubesindia.com detail layout) */}
            <div>
              <div
                style={{
                  border: '1.5px solid #e5e8f0',
                  borderRadius: 18,
                  overflow: 'hidden',
                  background: '#f7f8fc',
                  boxShadow: '0 10px 26px rgba(13,15,84,0.08)',
                  marginBottom: 16,
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }}
                />
              </div>
              <button
                type="button"
                className="btn-gold btn-gold-block"
                style={{ padding: '14px 20px', fontSize: '1rem' }}
                onClick={() => onOpenQuote(product.name)}
              >
                <ShoppingCart size={19} />
                Enquiry Now
              </button>
              <a
                href="/Hospira-Steel-Alloy-Catalog.pdf"
                download
                className="btn-outline-gold"
                style={{ width: '100%', marginTop: 10, borderRadius: 10 }}
              >
                <FileDown size={17} />
                Download Full PDF Catalog
              </a>
            </div>

            {/* Right Specs & Compliance */}
            <div>
              <span
                style={{
                  background: 'rgba(220,166,60,0.16)',
                  color: '#c48d24',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  padding: '5px 12px',
                  borderRadius: 999,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                {product.category} · {product.shape}
              </span>
              <h2
                style={{
                  color: '#0d0f54',
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
                  margin: '12px 0',
                }}
              >
                {product.name}
              </h2>
              {PRODUCT_PRICES[product.slug] && (
                <div
                  style={{
                    display: 'inline-block',
                    background: '#e9f7f4',
                    color: '#0d6e5e',
                    fontWeight: 700,
                    fontSize: '0.94rem',
                    padding: '6px 14px',
                    borderRadius: 8,
                    marginBottom: 12,
                  }}
                >
                  Indicative Rate: {PRODUCT_PRICES[product.slug]} · Ex-Vizag
                </div>
              )}
              <p style={{ color: '#5a607a', fontSize: '1.02rem', marginBottom: 22 }}>
                {product.summary}
              </p>

              <table className="spec-table" aria-label="Technical specifications">
                <tbody>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <tr key={key}>
                      <th>{key.replace(/([A-Z])/g, ' $1').trim()}</th>
                      <td>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div
                style={{
                  marginTop: 22,
                  padding: 18,
                  borderRadius: 14,
                  background: '#f7f8fc',
                  border: '1px solid #e5e8f0',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontWeight: 700,
                    color: '#0d0f54',
                    marginBottom: 8,
                  }}
                >
                  <ShieldCheck size={18} color="#dca63c" />
                  Authorized Mill Origins &amp; Quality Assurance
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#5a607a' }}>
                  Sourced from {MILL_PARTNERS.slice(0, 6).join(', ')}. Supplied with EN 10204 3.1 /
                  3.2 MTC, 100% XRF PMI test validation, and NABL ISO-17025 lab certification from
                  our Old Gajuwaka, Visakhapatnam stockyard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-navy">
        <div className="container">
          <h2 className="gradient-title section-heading">Related Stainless Products</h2>
          <div className="grid-4" style={{ marginTop: 28 }}>
            {related.map((item) => (
              <article key={item.slug} className="product-card">
                <div className="product-card-media">
                  <img src={item.image} alt={item.name} />
                  <span className="badge-featured">{item.category}</span>
                </div>
                <div className="product-card-body">
                  <h3 className="product-title">{item.name}</h3>
                  <span className="product-pill-spec">{item.badgeSpec}</span>
                  <Link to={`/products/${item.slug}`} className="btn-gold btn-gold-block">
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
