import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { BLOGS, COMPANY } from '../data/hospiraData';

function RichBlogBody({ post, onOpenQuote }) {
  return (
    <div>
      {post.intro && (
        <p style={{ color: '#2b3252', lineHeight: 1.78, fontSize: '1.05rem', marginBottom: 22 }}>
          {post.intro}
        </p>
      )}

      {post.sections ? (
        post.sections.map((sec, idx) => (
          <section key={idx} style={{ marginBottom: 26 }}>
            <h2
              style={{
                color: '#0d0f54',
                fontSize: '1.36rem',
                margin: '0 0 10px',
                lineHeight: 1.3,
              }}
            >
              {sec.heading}
            </h2>
            {sec.paragraphs?.map((p, pIdx) => (
              <p key={pIdx} style={{ color: '#454c68', lineHeight: 1.75, marginBottom: 12 }}>
                {p}
              </p>
            ))}

            {sec.bullets && (
              <ul
                style={{
                  margin: '10px 0 16px',
                  paddingLeft: 20,
                  color: '#2b3252',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}

            {sec.table && (
              <div style={{ overflowX: 'auto', margin: '16px 0' }}>
                <table className="spec-table">
                  <thead>
                    <tr>
                      {sec.table.headers.map((h) => (
                        <th key={h} style={{ width: 'auto' }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            style={cIdx === 0 ? { fontWeight: 700, color: '#0d0f54' } : undefined}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))
      ) : (
        <p style={{ color: '#5a607a', lineHeight: 1.7, marginBottom: 18 }}>{post.content}</p>
      )}

      {post.faqs && post.faqs.length > 0 && (
        <section
          style={{
            marginTop: 28,
            padding: '22px 20px',
            borderRadius: 14,
            background: '#f7f8fc',
            border: '1px solid #e5e8f0',
          }}
        >
          <h2 style={{ color: '#0d0f54', fontSize: '1.28rem', margin: '0 0 14px' }}>
            Frequently Asked Questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {post.faqs.map((f, idx) => (
              <div key={idx}>
                <h3 style={{ margin: '0 0 4px', color: '#0d0f54', fontSize: '1.02rem' }}>
                  {f.q}
                </h3>
                <p style={{ margin: 0, color: '#454c68', fontSize: '0.95rem', lineHeight: 1.65 }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {post.internalLinks && post.internalLinks.length > 0 && (
        <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {post.internalLinks.map((lnk) => (
            <Link key={lnk.to} to={lnk.to} className="filter-pill filter-pill-light">
              {lnk.label}
            </Link>
          ))}
        </div>
      )}

      <div
        style={{
          marginTop: 26,
          padding: '20px 22px',
          borderRadius: 14,
          background: '#0d0f54',
          color: '#ffffff',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
        }}
      >
        <div style={{ maxWidth: 580 }}>
          <div style={{ color: '#dca63c', fontWeight: 700, fontSize: '0.82rem', marginBottom: 4 }}>
            <CheckCircle2
              size={14}
              style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
            />
            HOSPIRA STEEL &amp; ALLOY · OLD GAJUWAKA, VISAKHAPATNAM
          </div>
          <div style={{ fontSize: '0.96rem' }}>
            Looking for reliable stainless steel pipes, sheets, flanges or industrial fittings?
            Contact Hospira Steel &amp; Alloy for product availability and quotations.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn-gold" onClick={() => onOpenQuote(post.title)}>
            Request Quote <ArrowRight size={16} />
          </button>
          <a href="tel:+917013361790" className="btn-outline-gold">
            <Phone size={15} /> {COMPANY.primaryPhone}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function BlogsPage({ onOpenQuote }) {
  const { id } = useParams();

  if (id) {
    const post = BLOGS.find((b) => b.id === id) || BLOGS[0];
    return (
      <div>
        <section className="subpage-banner-blue">
          <div className="container">
            <div className="breadcrumb-line">
              <Link to="/">Home</Link> / <Link to="/blogs">Technical Insights</Link> /{' '}
              {post.date}
            </div>
            <h1 className="subpage-title">{post.title}</h1>
            <p style={{ margin: 0, maxWidth: 740, color: 'rgba(255,255,255,0.9)' }}>
              {post.excerpt}
            </p>
          </div>
        </section>

        <section className="section-white">
          <div className="container" style={{ maxWidth: 960 }}>
            <Link
              to="/blogs"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#0d0f54',
                fontWeight: 600,
                marginBottom: 20,
              }}
            >
              <ArrowLeft size={16} /> Back to All Technical Articles
            </Link>

            <div
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid #e5e8f0',
                marginBottom: 26,
                background: '#f7f8fc',
              }}
            >
              <img
                src={post.image}
                alt={post.imageAlt || post.title}
                style={{ width: '100%', maxHeight: 400, objectFit: 'contain' }}
              />
            </div>

            <RichBlogBody post={post} onOpenQuote={onOpenQuote} />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="subpage-banner-blue">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Technical Insights
          </div>
          <h1 className="subpage-title">Technical Insights &amp; Guides</h1>
          <p style={{ margin: 0, maxWidth: 680, color: 'rgba(255,255,255,0.88)' }}>
            Practical metallurgical engineering notes on stainless steel grades, ASTM piping, and
            NABL quality testing.
          </p>
        </div>
      </section>

      <section className="section-navy">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {BLOGS.map((post) => (
            <article
              key={post.id}
              id={post.id}
              style={{
                background: '#ffffff',
                color: '#10142c',
                borderRadius: 18,
                overflow: 'hidden',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                boxShadow: '0 14px 32px rgba(6,9,36,0.22)',
              }}
            >
              <img
                src={post.image}
                alt={post.imageAlt || post.title}
                style={{ width: '100%', height: '100%', minHeight: 240, objectFit: 'cover' }}
              />
              <div style={{ padding: '28px 30px' }}>
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: '#c48d24',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: 8,
                  }}
                >
                  {post.date}
                </div>
                <h2 style={{ margin: '0 0 12px', color: '#0d0f54', fontSize: '1.42rem' }}>
                  {post.title}
                </h2>
                <p style={{ color: '#5a607a', lineHeight: 1.7, marginBottom: 18 }}>
                  {post.excerpt || post.content}
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Link to={`/blogs/${post.id}`} className="btn-gold">
                    Read Full Article <ArrowRight size={16} />
                  </Link>
                  <button
                    type="button"
                    className="btn-outline-gold"
                    onClick={() => onOpenQuote(post.title)}
                  >
                    Consult Metallurgy Desk
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
