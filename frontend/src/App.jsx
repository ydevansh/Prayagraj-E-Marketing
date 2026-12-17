import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import CaseStudyDetails from './pages/CaseStudyDetails';
import { popularCategories } from './data/categoriesData';

function RoutePlaceholder({ title, path }) {
  return (
    <section className="section">
      <div className="container">
        <div
          className="card text-center fadeIn"
          style={{ maxWidth: '640px', marginInline: 'auto' }}
        >
          <span className="eyebrow">Route Ready</span>
          <h1 className="section-heading">{title}</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Temporary placeholder for <code>{path}</code>. Page content will be
            implemented in upcoming steps.
          </p>
        </div>
      </div>
    </section>
  );
}

function CategoryPlaceholder() {
  const { slug } = useParams();
  const category = popularCategories.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <section className="section">
      <div className="container">
        <div
          className="card text-center fadeIn"
          style={{ maxWidth: '640px', marginInline: 'auto' }}
        >
          <span className="eyebrow">
            {category ? category.businessCount : 'Industry Focus'}
          </span>
          <h1 className="section-heading">
            {category ? category.name : 'Category Not Found'}
          </h1>
          <p
            style={{
              color: 'var(--color-text-secondary)',
              marginBottom: '1.5rem',
            }}
          >
            {category
              ? `${category.description} Dedicated agency solutions for /categories/${slug} will be expanded in upcoming steps.`
              : `No category matched "${slug}".`}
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
          <Route
            path="/services"
            element={<RoutePlaceholder title="Services" path="/services" />}
          />
          <Route
            path="/businesses"
            element={
              <RoutePlaceholder
                title="Businesses We Serve"
                path="/businesses"
              />
            }
          />
          <Route path="/categories/:slug" element={<CategoryPlaceholder />} />
          <Route
            path="/case-studies/:slug"
            element={<CaseStudyDetails />}
          />
          <Route
            path="/about"
            element={<RoutePlaceholder title="About Us" path="/about" />}
          />
          <Route
            path="/portfolio"
            element={<RoutePlaceholder title="Portfolio" path="/portfolio" />}
          />
          <Route
            path="/blog"
            element={<RoutePlaceholder title="Blog" path="/blog" />}
          />
          <Route
            path="/contact"
            element={
              <RoutePlaceholder
                title="Contact & Get a Quote"
                path="/contact"
              />
            }
          />
          <Route
            path="*"
            element={<RoutePlaceholder title="Page Not Found" path="*" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
