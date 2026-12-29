import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingChrome from './components/FloatingChrome';
import QuoteModal from './components/QuoteModal';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import CertificationsPage from './pages/CertificationsPage';
import BranchesPage from './pages/BranchesPage';
import CataloguesPage from './pages/CataloguesPage';
import ContactPage from './pages/ContactPage';
import BlogsPage from './pages/BlogsPage';
import FaqsPage from './pages/FaqsPage';
import TestimonialsPage from './pages/TestimonialsPage';
import LandingGuidePage, { LANDING_CONFIGS } from './pages/LandingGuidePage';
import { BLOGS } from './data/hospiraData';

const ROUTE_SEO = {
  '/': {
    title: 'Stainless Steel Products in Visakhapatnam | Hospira Steel & Alloy | SS 304 & 316 Pipes, Sheets & Valves',
    desc: 'Authorized Jindal Stainless dealer in Old Gajuwaka, Visakhapatnam since 2006. Ready stock of SS 304, 316, 309, 310 & 321 pipes, sheets, plates, coils, flanges, fittings, valves & wiremesh.',
  },
  '/about': {
    title: 'About Hospira Steel & Alloy | Trusted Stainless Steel Dealer in Visakhapatnam Since 2006',
    desc: 'Learn about Hospira Steel & Alloy in Old Gajuwaka, Visakhapatnam — 20+ years supplying Jindal Stainless pipes, sheets, plates, flanges, fittings & valves across AP & India.',
  },
  '/products': {
    title: 'Stainless Steel Pipes, Sheets, Flanges, Valves & Wiremesh | Hospira Steel & Alloy Vizag',
    desc: 'Explore 16 stainless steel & alloy product lines in Visakhapatnam: Seamless & ERW Pipes, Sheets, Plates, Coils, Flanges, Fittings, Valves, SS Wiremesh, Weldmesh, Perforated Sheets & Patti.',
  },
  '/certifications': {
    title: 'ISO 9001:2015, EN 10204 3.1 MTC & PMI Testing | Hospira Steel & Alloy',
    desc: 'Quality assurance at Hospira Steel & Alloy: ISO 9001:2015, EN 10204 3.1/3.2 Mill Test Certificates, 100% PMI verification, NABL ISO-17025 & BHEL approvals.',
  },
  '/branches': {
    title: 'Branches & Partner Plants | Hospira Steel & Alloy Visakhapatnam & Pan-India',
    desc: 'Headquartered in Old Gajuwaka, Visakhapatnam with distribution across Vijayawada, Mumbai, Ahmedabad, Raipur, Baddi, Haridwar, Pithampur & Guwahati.',
  },
  '/catalogues': {
    title: 'Download Product Catalog PDF & Grade Matrix | Hospira Steel & Alloy',
    desc: 'Download the official Hospira Steel & Alloy PDF catalog and view ASTM/ASME grade reference tables for SS 304, 316L, Duplex & Alloy steels.',
  },
  '/contact': {
    title: 'Contact Hospira Steel & Alloy | Old Gajuwaka, NH-5, Visakhapatnam',
    desc: 'Contact Hospira Steel & Alloy at 8-6-45, Opp. Westside Showroom, NH-5, Old Gajuwaka, Visakhapatnam 530026. Call +91 7013361790 / +91 9885121388.',
  },
  '/blogs': {
    title: 'Stainless Steel Guides & Technical Insights | Hospira Steel & Alloy Vizag',
    desc: 'Read technical guides on Jindal SS 304 vs 316L pipes, sheets, ASTM A312 piping & EN 10204 3.1 MTC compliance in Visakhapatnam.',
  },
  '/faqs': {
    title: 'Frequently Asked Questions | Hospira Steel & Alloy Visakhapatnam',
    desc: 'Answers about Hospira Steel & Alloy inventory, SS grades, Mill Test Certificates, cut-to-length shearing & Visakhapatnam dispatch.',
  },
  '/testimonials': {
    title: 'Client Testimonials | Hospira Steel & Alloy Visakhapatnam',
    desc: 'Reviews from EPC contractors, marine shipyards, pharma plants & builders served by Hospira Steel & Alloy.',
  },
  '/stainless-steel-pipe': {
    title: 'Stainless Steel Pipe Suppliers in Visakhapatnam | Hospira Steel & Alloy',
    desc: 'Authorized Jindal Stainless pipe dealer in Old Gajuwaka, Visakhapatnam. Ready stock of Seamless & ERW SS 304, 304L, 316, 316L, 309, 310 & 321 pipes.',
  },
  '/ss-pipe-supplier-in-vizag': {
    title: 'Leading SS Pipe Supplier in Vizag & Andhra Pradesh | Hospira Steel & Alloy',
    desc: 'Trusted SS 304 & 316 pipe supplier in Visakhapatnam serving Gajuwaka, Parwada, Atchutapuram, Kakinada, Vijayawada & pan-India since 2006.',
  },
  '/sheet-plate': {
    title: 'Stainless Steel Sheets, Plates & Coils in Visakhapatnam | Hospira Steel & Alloy',
    desc: 'SS 304 & 316 sheets, HR plates, slit coils, 2B, BA, No.4 Hairline, 8K Mirror & PVD finishes in Visakhapatnam.',
  },
  '/fittings-flange-fasteners': {
    title: 'SS Flanges, Pipe Fittings, Valves & Fasteners in Vizag | Hospira Steel & Alloy',
    desc: 'ASME B16.5 flanges, B16.9 buttweld & B16.11 forged fittings, nipples, valves & SS 304/316 fasteners in Visakhapatnam.',
  },
};

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;

    const slug = pathname.replace(/^\//, '');
    const landing = LANDING_CONFIGS[slug];
    const blogMatch = pathname.startsWith('/blogs/')
      ? BLOGS.find((b) => b.id === pathname.replace('/blogs/', ''))
      : null;
    const meta = blogMatch
      ? {
          title: blogMatch.seoTitle || `${blogMatch.title} | Hospira Steel & Alloy`,
          desc: blogMatch.metaDescription || blogMatch.excerpt,
          keywords: blogMatch.keywords || '',
        }
      : landing
        ? { title: landing.seoTitle, desc: landing.seoDesc, keywords: landing.seoKeywords }
        : ROUTE_SEO[pathname] || ROUTE_SEO['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.desc);
    const kwTag = document.querySelector('meta[name="keywords"]');
    if (kwTag && meta.keywords) kwTag.setAttribute('content', meta.keywords);
  }, [pathname, search]);
  return null;
}

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState('');

  const handleOpenQuote = (productName) => {
    setQuoteProduct(productName || 'Stainless Steel Pipes');
    setQuoteOpen(true);
  };

  return (
    <>
      <ScrollToTop />
      <Header onOpenQuote={handleOpenQuote} />
      <main className="page-main">
        <Routes>
          <Route path="/" element={<HomePage onOpenQuote={handleOpenQuote} />} />
          <Route path="/products" element={<ProductsPage onOpenQuote={handleOpenQuote} />} />
          <Route
            path="/products/:slug"
            element={<ProductDetailPage onOpenQuote={handleOpenQuote} />}
          />
          <Route path="/about" element={<AboutPage onOpenQuote={handleOpenQuote} />} />
          <Route
            path="/certifications"
            element={<CertificationsPage onOpenQuote={handleOpenQuote} />}
          />
          <Route path="/branches" element={<BranchesPage />} />
          <Route
            path="/catalogues"
            element={<CataloguesPage onOpenQuote={handleOpenQuote} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blogs" element={<BlogsPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/blogs/:id" element={<BlogsPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/faqs" element={<FaqsPage onOpenQuote={handleOpenQuote} />} />
          <Route
            path="/testimonials"
            element={<TestimonialsPage onOpenQuote={handleOpenQuote} />}
          />
          {Object.keys(LANDING_CONFIGS).map((slug) => (
            <Route
              key={slug}
              path={`/${slug}`}
              element={<LandingGuidePage pageKey={slug} onOpenQuote={handleOpenQuote} />}
            />
          ))}
          <Route path="*" element={<HomePage onOpenQuote={handleOpenQuote} />} />
        </Routes>
      </main>
      <Footer />
      <FloatingChrome />
      <QuoteModal
        open={quoteOpen}
        initialProduct={quoteProduct}
        onClose={() => setQuoteOpen(false)}
      />
    </>
  );
}
