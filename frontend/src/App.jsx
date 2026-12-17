import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import ServiceDetails from './pages/ServiceDetails';
import PortfolioPage from './pages/PortfolioPage';
import CaseStudyDetails from './pages/CaseStudyDetails';
import PricingPage from './pages/PricingPage';
import Contact from './pages/Contact';

function RoutePlaceholder({ title, subtitle, path }) {
  return (
    <section className="section">
      <div className="container">
        <div
          className="card text-center fadeIn"
          style={{ maxWidth: '640px', marginInline: 'auto' }}
        >
          <span className="eyebrow">Prayagraj E-Marketing</span>
          <h1 className="section-heading">{title}</h1>
          <p
            style={{
              color: 'var(--color-text-secondary)',
              marginBottom: '1.5rem',
            }}
          >
            {subtitle || (
              <>
                Page content for <code>{path}</code> will be expanded in
                upcoming steps.
              </>
            )}
          </p>
          <Link to="/" className="secondary-btn">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetails />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetails />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route
            path="/about"
            element={
              <RoutePlaceholder
                title="About Prayagraj E-Marketing"
                subtitle="We are a creative digital marketing agency helping local businesses and startups grow through Reels & video editing, paid ads, custom websites, social media management, and branding."
                path="/about"
              />
            }
          />
          <Route
            path="/blog"
            element={
              <RoutePlaceholder
                title="Digital Marketing Insights & Blog"
                subtitle="Articles and growth guides on Reels strategy, Meta & Google Ads, and brand building will be published here."
                path="/blog"
              />
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <RoutePlaceholder
                title="Page Not Found"
                subtitle="The page you are looking for does not exist."
                path="*"
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
