import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/hospiraData';

export default function FaqsPage({ onOpenQuote }) {
  const [openId, setOpenId] = useState(1);

  return (
    <div>
      <section className="subpage-banner-blue">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / FAQ&apos;s
          </div>
          <h1 className="subpage-title">Frequently Asked Questions</h1>
          <p style={{ margin: 0, maxWidth: 680, color: 'rgba(255,255,255,0.88)' }}>
            Answers on Hospira Steel &amp; Alloy&apos;s Visakhapatnam inventory, MTC traceability,
            custom shearing, and port logistics.
          </p>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <div className="faq-list">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>

          <div className="section-center-cta">
            <button
              type="button"
              className="btn-gold"
              onClick={() => onOpenQuote('Technical / Procurement Question')}
            >
              Ask Our Procurement Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
