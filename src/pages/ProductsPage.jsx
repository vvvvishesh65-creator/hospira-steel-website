import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_PRICES,
  PRODUCT_CATEGORIES_FILTER,
  SHAPE_FORMATS,
} from '../data/hospiraData';
import { LANDING_CONFIGS } from './LandingGuidePage';

export default function ProductsPage({ onOpenQuote }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [category, setCategory] = useState(initialCat);
  const [shape, setShape] = useState('All Shapes');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) setCategory(paramCat);
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = category === 'All' || p.category === category;
    const matchShape = shape === 'All Shapes' || p.shape === shape;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.badgeSpec.toLowerCase().includes(q) ||
      Object.values(p.specs).some((val) => val.toLowerCase().includes(q));
    return matchCat && matchShape && matchQuery;
  });

  return (
    <div>
      <section className="subpage-banner-blue">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Products
          </div>
          <h1 className="subpage-title">Our Products</h1>
          <p style={{ margin: 0, maxWidth: 680, color: 'rgba(255,255,255,0.88)' }}>
            12 integrated stainless steel, duplex, alloy, and carbon steel product lines stocked in
            Old Gajuwaka, Visakhapatnam with EN 10204 3.1/3.2 MTCs.
          </p>
        </div>
      </section>

      <section className="section-navy">
        <div className="container">
          {/* Search & Shape Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '20px',
            }}
          >
            <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: 420 }}>
              <Search
                size={18}
                color="#7d849d"
                style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: 42 }}
                placeholder="Search by grade (316L, S32205), ASTM, or product..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.85rem',
                  color: 'rgba(255,255,255,0.75)',
                }}
              >
                <SlidersHorizontal size={15} color="#dca63c" />
                Shape:
              </span>
              {SHAPE_FORMATS.map((sh) => (
                <button
                  key={sh}
                  type="button"
                  className={`filter-pill ${shape === sh ? 'active' : ''}`}
                  onClick={() => setShape(sh)}
                >
                  {sh}
                </button>
              ))}
            </div>
          </div>

          {/* Classification Pills */}
          <div className="filter-pills" style={{ marginBottom: '34px' }}>
            {PRODUCT_CATEGORIES_FILTER.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filtered.length === 0 ? (
            <div
              style={{
                background: 'rgba(255,255,255,0.08)',
                borderRadius: 16,
                padding: '44px 24px',
                textAlign: 'center',
              }}
            >
              <h3 style={{ margin: '0 0 8px' }}>No matching catalog items found</h3>
              <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 18 }}>
                Try clearing filters or request custom sizing directly from our Visakhapatnam desk.
              </p>
              <button
                type="button"
                className="btn-gold"
                onClick={() => {
                  setCategory('All');
                  setShape('All Shapes');
                  setQuery('');
                  setSearchParams({});
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid-4">
              {filtered.map((prod) => (
                <article key={prod.slug} className="product-card">
                  <div className="product-card-media">
                    <img src={prod.image} alt={prod.name} />
                    <span className="badge-featured">
                      {prod.featured ? 'FEATURED' : prod.category}
                    </span>
                  </div>
                  <div className="product-card-body">
                    <div className="product-cat-label">{prod.category}</div>
                    <h3 className="product-title">{prod.name}</h3>
                    <p className="product-spec-line">{prod.summary}</p>
                    <span className="product-pill-spec">{prod.badgeSpec}</span>
                    {PRODUCT_PRICES[prod.slug] && (
                      <div
                        style={{
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          color: '#0d6e5e',
                          marginBottom: 12,
                        }}
                      >
                        Price: {PRODUCT_PRICES[prod.slug]}
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link
                        to={`/products/${prod.slug}`}
                        className="btn-gold"
                        style={{ flex: 1, padding: '10px 12px', borderRadius: 10, fontSize: '0.86rem' }}
                      >
                        View Details
                      </Link>
                      <button
                        type="button"
                        className="btn-outline-gold"
                        style={{ padding: '10px 12px', borderRadius: 10, fontSize: '0.86rem' }}
                        onClick={() => onOpenQuote(prod.name)}
                      >
                        Quote
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Visakhapatnam Product & Supply Guides (all SEO landing pages) */}
          <div
            style={{
              marginTop: 52,
              padding: '28px 24px',
              borderRadius: 16,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.14)',
            }}
          >
            <h2 className="gradient-title" style={{ fontSize: '1.45rem', marginBottom: 10 }}>
              Visakhapatnam Product &amp; Supply Guides
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.92rem', marginBottom: 18 }}>
              Explore dedicated specification and supply pages for Visakhapatnam, Gajuwaka, Parwada,
              Atchutapuram &amp; Andhra Pradesh:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {Object.entries(LANDING_CONFIGS).map(([slug, cfg]) => (
                <Link
                  key={slug}
                  to={`/${slug}`}
                  className="filter-pill"
                  style={{ textDecoration: 'none' }}
                >
                  {cfg.breadcrumb}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
