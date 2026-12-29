import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import {
  COMPANY,
  HERO_SLIDES,
  CATEGORIES,
  PRODUCTS,
  FAQS,
  BLOGS,
  GALLERY_PHOTOS,
  TESTIMONIALS,
  TRUSTED_GIANTS,
  MILL_PARTNERS,
} from '../data/hospiraData';
import GoogleMapSection from '../components/GoogleMapSection';
import SteelToolsSection from '../components/SteelToolsSection';
import { LANDING_CONFIGS } from './LandingGuidePage';

export default function HomePage({ onOpenQuote }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <div>
      {/* 1. HERO CAROUSEL */}
      <section className="hero-section" aria-label="Featured showcase">
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${currentSlide.image})` }}
        />
        <div className="hero-overlay" />

        <div className="container hero-content">
          <div className="hero-eyebrow">{currentSlide.eyebrow}</div>
          <h1 className="hero-title">{currentSlide.title}</h1>
          <p className="hero-subtitle">{currentSlide.subtitle}</p>

          <div className="hero-actions">
            {currentSlide.ctaTo.startsWith('#') ? (
              <a href={currentSlide.ctaTo} className="btn-gold">
                {currentSlide.ctaLabel}
                <ArrowRight size={18} />
              </a>
            ) : (
              <Link to={currentSlide.ctaTo} className="btn-gold">
                {currentSlide.ctaLabel}
                <ArrowRight size={18} />
              </Link>
            )}
            <button
              type="button"
              className="btn-outline-gold"
              style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.5)' }}
              onClick={() => onOpenQuote('Stainless Steel Pipes')}
            >
              Request Custom Quote
            </button>
          </div>

          <div className="hero-stats-row">
            {COMPANY.stats.map((st) => (
              <div key={st.label}>
                <div className="hero-stat-val">{st.value}</div>
                <div className="hero-stat-lbl">{st.label}</div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="hero-arrow prev"
          aria-label="Previous slide"
          onClick={() =>
            setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className="hero-arrow next"
          aria-label="Next slide"
          onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
        >
          <ChevronRight size={22} />
        </button>

        <div className="hero-dots" role="tablist" aria-label="Hero slide indicators">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === slideIdx}
              aria-label={`Slide ${idx + 1}`}
              className={`hero-dot ${idx === slideIdx ? 'active' : ''}`}
              onClick={() => setSlideIdx(idx)}
            />
          ))}
        </div>
      </section>

      {/* 2. ABOUT SECTION (#0d0f54) */}
      <section id="about" className="section-navy">
        <div className="container about-grid">
          <div className="about-visual-card">
            <img
              src="/images/head-office.png"
              alt="Hospira Steel & Alloy Head Office in Old Gajuwaka, Visakhapatnam"
              className="about-visual-img"
            />
            <div className="about-visual-caption">
              <div>
                <div style={{ fontWeight: 800, color: '#0d0f54', fontSize: '1.05rem' }}>
                  Our Head Office
                </div>
                <div style={{ fontSize: '0.84rem', color: '#5a607a' }}>
                  {COMPANY.headOffice}
                </div>
              </div>
              <span className="about-badge-gold">EST. SEPT 2006</span>
            </div>
            <div
              style={{
                marginTop: '12px',
                paddingTop: '12px',
                borderTop: '1px solid #e5e8f0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.82rem',
                color: '#0d0f54',
                fontWeight: 600,
              }}
            >
              <MapPin size={16} color="#c48d24" />
              NH-16 Access (0.1 KM) · Visakhapatnam Seaport (12.5 KM)
            </div>
          </div>

          <div>
            <h2 className="gradient-title section-heading-left">
              About Hospira Steel &amp; Alloy
            </h2>
            <p className="about-body">
              Welcome to <strong>Hospira Steel &amp; Alloy</strong>, your trusted destination for
              high-quality stainless steel products. As one of the leading Jindal stainless steel
              pipe dealers in Visakhapatnam, we have been supplying a comprehensive range of
              stainless steel materials since our establishment in September 2006. With two decades
              of experience, we serve industrial, commercial, residential, and infrastructure
              projects across grades including SS 304, SS 304L, SS 316, SS 316L, SS 309/309S, SS
              310/310S, and SS 321/321H.
            </p>
            <p className="about-body">
              Our inventory as stainless steel pipe dealers in Visakhapatnam includes SS 304 and SS
              316 sheets and plates alongside other grades, making us dependable SS sheet suppliers
              in Vizag and SS 304 and 316 sheet plate suppliers in Visakhapatnam. We stock pipes,
              seamless pipes, ERW pipes, SS flanges, SS pipe fittings in Vizag, SS valves, and
              fasteners, along with nuts, bolts, washers, round bars, wire, angles, and channels.
            </p>
            <p className="about-body">
              Supporting both industrial and architectural or residential projects, we operate as
              reliable SS pipe suppliers in Visakhapatnam and SS 316 and 304 pipe suppliers in
              Visakhapatnam. We supply across Visakhapatnam—including Gajuwaka, Parwada,
              Atchutapuram, Vizianagaram, Srikakulam, Kakinada, Rajahmundry, Vijayawada, and
              Nellore—as well as Andhra Pradesh, Telangana, Odisha, Chhattisgarh, and across India.
              For SS pipes, SS sheet 304 Vizag requirements, flanges, fittings, valves, and
              fasteners across 304, 316, 309, 310, and 321 grades, rely on Hospira Steel &amp; Alloy
              for consistent quality and competitive pricing.
            </p>

            <div className="mill-chips" aria-label="Authorized mill partners">
              {MILL_PARTNERS.slice(0, 7).map((mill) => (
                <span key={mill} className="mill-chip">
                  <ShieldCheck
                    size={13}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }}
                    color="#dca63c"
                  />
                  {mill}
                </span>
              ))}
            </div>

            <Link to="/about" className="btn-gold">
              View More
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES SECTION (#0d0f54) */}
      <section id="categories" className="section-navy" style={{ paddingTop: 24 }}>
        <div className="container">
          <h2 className="gradient-title section-heading">Categories</h2>
          <p className="section-sub">
            Ready-stock stainless steel, duplex, carbon, alloy, and nickel-base alloys across all
            industrial schedules and surface finishes.
          </p>

          <div className="grid-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${encodeURIComponent(cat.filterKey)}`}
                className="category-card"
              >
                <div className="category-img-wrap">
                  <img src={cat.image} alt={cat.title} />
                </div>
                <h3 className="category-title">{cat.title}</h3>
                <p className="category-sub">{cat.subtitle}</p>
                <div className="category-spec">{cat.count}</div>
              </Link>
            ))}
          </div>

          <div className="section-center-cta">
            <Link to="/products" className="btn-gold">
              View More
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION (#ffffff) */}
      <section className="section-white">
        <div className="container">
          <h5 className="gradient-title faq-eyebrow">FREQUENTLY ASKED QUESTIONS</h5>

          <div className="faq-list">
            {FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>

          <div className="section-center-cta">
            <Link to="/faqs" className="btn-gold">
              View More
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. LATEST BLOG / TECHNICAL INSIGHTS (#0d0f54) */}
      <section className="section-navy">
        <div className="container">
          <h2 className="gradient-title section-heading">Latest Insights</h2>
          <p className="section-sub">
            Metallurgical guides, ASTM selection briefs, and quality compliance insights from our
            Visakhapatnam engineering desk.
          </p>

          <div className="grid-3">
            {BLOGS.slice(0, 3).map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-media">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="blog-body">
                  <div className="blog-meta">{post.date}</div>
                  <h3 className="blog-title">{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <Link to={`/blogs#${post.id}`} className="blog-read-more">
                    READ MORE <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="section-center-cta">
            <Link to="/blogs" className="btn-gold">
              View More
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6B. VIZAG STOREFRONT & STOCKYARD GALLERY (from hospirasteel.com) */}
      <section className="section-offwhite">
        <div className="container">
          <h2 className="gradient-title section-heading">
            Vizag Storefront &amp; Stockyard Gallery
          </h2>
          <p className="section-sub section-sub-dark">
            Inside our Old Gajuwaka, Visakhapatnam facility — ready-stock Jindal Stainless pipes,
            sheets, flanges, valves, and fasteners.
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
      </section>

      {/* 7. TESTIMONIALS & TRUSTED GIANTS (#ffffff) */}
      <section className="section-white">
        <div className="container">
          <h2 className="gradient-title section-heading">Our Testimonials</h2>
          <p className="section-sub section-sub-dark">
            Trusted across Visakhapatnam, Andhra Pradesh, and pan-India industrial corridors for
            certified stainless alloys and rapid port-side dispatch.
          </p>

          <div className="grid-4">
            {TESTIMONIALS.map((t) => (
              <article key={t.id} className="testimonial-card">
                <div className="quote-circle">&rdquo;</div>
                <p className="testimonial-text">{t.quote}</p>
                <div className="testimonial-footer">
                  <div>
                    <div style={{ fontWeight: 700, color: '#0d0f54', fontSize: '0.94rem' }}>
                      {t.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#5a607a' }}>{t.company}</div>
                  </div>
                  <span className="google-badge" title="Verified Client Review">
                    G
                  </span>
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
            <Link to="/testimonials" className="btn-gold">
              View More
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7B. PIPE WEIGHT CALCULATOR & GRADE CONTENTS TABLE */}
      <SteelToolsSection onOpenQuote={onOpenQuote} />

      {/* 7C. VISAKHAPATNAM PRODUCT & SUPPLY GUIDES */}
      <section className="section-white" style={{ padding: '44px 0' }}>
        <div className="container">
          <h2 className="gradient-title section-heading" style={{ fontSize: '1.75rem' }}>
            Visakhapatnam Product &amp; Supply Guides
          </h2>
          <p className="section-sub section-sub-dark" style={{ marginBottom: 24 }}>
            Browse dedicated product specification pages for Vizag, Gajuwaka, Parwada,
            Atchutapuram &amp; Andhra Pradesh.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
            {Object.entries(LANDING_CONFIGS).map(([slug, cfg]) => (
              <Link key={slug} to={`/${slug}`} className="filter-pill filter-pill-light">
                {cfg.breadcrumb}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GOOGLE MAP AT HOME BOTTOM */}
      <GoogleMapSection />
    </div>
  );
}
