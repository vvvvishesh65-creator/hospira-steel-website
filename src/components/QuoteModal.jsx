import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { COMPANY, PRODUCTS } from '../data/hospiraData';

export default function QuoteModal({ open, initialProduct, onClose }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    product: initialProduct || PRODUCTS[0].name,
    grade: 'SS 304 / 316L',
    quantity: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        product: initialProduct || prev.product,
      }));
    }
  }, [open, initialProduct]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildWhatsappHref = () => {
    const text = `Hello Hospira Steel & Alloy, I would like a quote for ${form.product} (Grade: ${form.grade}, Qty: ${form.quantity || 'TBD'}). Name: ${form.name || 'N/A'}, Company: ${form.company || 'N/A'}, Phone: ${form.phone || 'N/A'}. ${form.message}`;
    return `https://wa.me/917013361790?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '18px',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#c48d24',
                textTransform: 'uppercase',
              }}
            >
              24-Hour Procurement Desk · Visakhapatnam
            </span>
            <h3 style={{ margin: '4px 0 0', color: '#0d0f54', fontSize: '1.45rem' }}>
              Request Custom Quote
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{
              background: '#f2f4fa',
              border: 'none',
              width: 36,
              height: 36,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0d0f54',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '18px 0 6px' }}>
            <CheckCircle2 size={52} color="#2bb5a0" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ margin: '0 0 8px', color: '#0d0f54', fontSize: '1.25rem' }}>
              Enquiry Prepared for Hospira Steel &amp; Alloy
            </h4>
            <p style={{ color: '#5a607a', fontSize: '0.94rem', marginBottom: '20px' }}>
              Thank you{form.name ? `, ${form.name}` : ''}. Our Old Gajuwaka desk responds within
              24 hours, or you can send these specifications directly on WhatsApp for immediate
              pricing.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href={buildWhatsappHref()}
                target="_blank"
                rel="noreferrer"
                className="btn-gold"
                style={{ background: '#25d366', borderColor: '#25d366' }}
              >
                <MessageCircle size={18} />
                Send via WhatsApp Now
              </a>
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                  `RFQ: ${form.product} (${form.grade})`
                )}&body=${encodeURIComponent(
                  `Name: ${form.name}\nCompany: ${form.company}\nPhone: ${form.phone}\nProduct: ${form.product}\nGrade: ${form.grade}\nQuantity/Size: ${form.quantity}\nDetails: ${form.message}`
                )}`}
                className="btn-outline-gold"
              >
                Open Email Client
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="form-field">
              <label htmlFor="q-name">Your Name *</label>
              <input
                id="q-name"
                required
                className="form-input"
                placeholder="e.g. Rajesh Kumar"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="q-company">Company / Organization</label>
              <input
                id="q-company"
                className="form-input"
                placeholder="Company name"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="q-phone">Phone / WhatsApp *</label>
              <input
                id="q-phone"
                required
                className="form-input"
                placeholder="+91 98XXXXXXXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="q-email">Email Address</label>
              <input
                id="q-email"
                type="email"
                className="form-input"
                placeholder="procurement@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="q-product">Product Category</label>
              <select
                id="q-product"
                className="form-input"
                value={form.product}
                onChange={(e) => setForm({ ...form, product: e.target.value })}
              >
                <option value="General Stainless Steel Enquiry">
                  General Stainless Steel Enquiry
                </option>
                {PRODUCTS.map((p) => (
                  <option key={p.slug} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="q-grade">Grade &amp; Size / Quantity</label>
              <input
                id="q-grade"
                className="form-input"
                placeholder="e.g. SS 316L, 2&quot; Sch 40, 500 m"
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
              />
            </div>
            <div className="form-field full">
              <label htmlFor="q-msg">Specification / Delivery Location</label>
              <textarea
                id="q-msg"
                rows={3}
                className="form-input"
                placeholder="Share schedule, length, MTC 3.1/PMI requirements, or Vizag/AP delivery site..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <div className="form-field full" style={{ marginTop: '4px' }}>
              <button type="submit" className="btn-gold btn-gold-block">
                <Send size={16} />
                Submit Quote Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
