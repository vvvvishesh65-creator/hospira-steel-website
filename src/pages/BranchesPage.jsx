import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search } from 'lucide-react';
import { BRANCHES } from '../data/hospiraData';

const ZONES = ['All', 'Andhra Pradesh', 'West', 'North', 'Central', 'East'];

export default function BranchesPage() {
  const [zone, setZone] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = BRANCHES.filter((b) => {
    const matchZone = zone === 'All' || b.zone === zone;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.city.toLowerCase().includes(q) ||
      b.role.toLowerCase().includes(q);
    return matchZone && matchQ;
  });

  return (
    <div>
      <section className="subpage-banner-blue">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Branches &amp; Nationwide Plants
          </div>
          <h1 className="subpage-title">Branches &amp; Partner Outposts</h1>
          <p style={{ margin: 0, maxWidth: 680, color: 'rgba(255,255,255,0.88)' }}>
            Headquartered in Old Gajuwaka, Visakhapatnam with an Andhra Pradesh distribution hub
            and manufacturing/stocking outposts across West, North, Central &amp; East India.
          </p>
        </div>
      </section>

      <section className="section-navy">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 28,
            }}
          >
            <div className="filter-pills">
              {ZONES.map((z) => (
                <button
                  key={z}
                  type="button"
                  className={`filter-pill ${zone === z ? 'active' : ''}`}
                  onClick={() => setZone(z)}
                >
                  {z}
                </button>
              ))}
            </div>
            <div style={{ position: 'relative', minWidth: 260 }}>
              <Search
                size={16}
                color="#7d849d"
                style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: 38 }}
                placeholder="Search city or plant..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="grid-3">
            {filtered.map((b) => (
              <article key={b.name} className="category-card" style={{ padding: 22 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      background: 'rgba(220,166,60,0.16)',
                      color: '#c48d24',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      padding: '4px 10px',
                      borderRadius: 999,
                    }}
                  >
                    {b.zone} Zone
                  </span>
                  <MapPin size={18} color="#0d0f54" />
                </div>
                <h3 style={{ margin: '0 0 4px', color: '#0d0f54', fontSize: '1.08rem' }}>
                  {b.name}
                </h3>
                <div
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: '#1849c6',
                    marginBottom: 10,
                  }}
                >
                  {b.role}
                </div>
                <p style={{ margin: '0 0 14px', fontSize: '0.9rem', color: '#5a607a', flex: 1 }}>
                  {b.city}
                </p>
                <div className="category-spec" style={{ textAlign: 'left' }}>
                  {b.highlight}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
