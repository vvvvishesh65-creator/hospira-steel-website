import React, { useEffect, useState } from 'react';
import {
  ChevronUp,
  MessageCircle,
  Phone,
  Mail,
  FileDown,
} from 'lucide-react';
import { COMPANY } from '../data/hospiraData';

export default function FloatingChrome() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Sticky Right Quick-Action Bar (functional upgrade of pipestubesindia.com) */}
      <aside className="sticky-social-bar" aria-label="Quick contact channels">
        <a
          href={COMPANY.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          title="WhatsApp Hospira Steel & Alloy"
          className="sticky-social-btn"
          style={{ background: '#25d366' }}
        >
          <MessageCircle size={19} />
        </a>
        <a
          href="tel:+917013361790"
          title="Call +91 7013361790"
          className="sticky-social-btn"
          style={{ background: '#1849c6' }}
        >
          <Phone size={18} />
        </a>
        <a
          href={`mailto:${COMPANY.email}`}
          title="Email hospira.steel@gmail.com"
          className="sticky-social-btn"
          style={{ background: '#0d0f54' }}
        >
          <Mail size={18} />
        </a>
        <a
          href="/Hospira-Steel-Alloy-Catalog.pdf"
          download
          title="Download Product Catalog PDF"
          className="sticky-social-btn"
          style={{ background: '#dca63c' }}
        >
          <FileDown size={19} />
        </a>
      </aside>

      {/* Bottom Right Floating Actions */}
      <div className="floating-actions">
        {showTop && (
          <button
            type="button"
            className="back-to-top"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ChevronUp size={24} />
          </button>
        )}
        <a
          href={COMPANY.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="whatsapp-float"
          aria-label="Chat on WhatsApp"
          title="Instant WhatsApp Quote"
        >
          <MessageCircle size={26} />
        </a>
      </div>
    </>
  );
}
