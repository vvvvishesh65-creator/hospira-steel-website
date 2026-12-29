import React from 'react';
import { Link } from 'react-router-dom';
import { BLOGS } from '../data/hospiraData';

export default function BlogsPage({ onOpenQuote }) {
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
                alt={post.title}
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
                  {post.content}
                </p>
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => onOpenQuote(post.title)}
                >
                  Consult Our Metallurgy Desk
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
