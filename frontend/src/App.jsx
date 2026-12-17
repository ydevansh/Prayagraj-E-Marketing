import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Heart, MapPin, Sparkles, Star } from 'lucide-react';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import { popularCategories } from './data/categoriesData';
import { featuredBusinesses } from './data/businessesData';
import { useFavorites } from './hooks/useFavorites';

function RoutePlaceholder({ title, path }) {
  return (
    <section className="section">
      <div className="container">
        <div className="card text-center fadeIn" style={{ maxWidth: '640px', marginInline: 'auto' }}>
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
            {category ? category.businessCount : 'Category Listing'}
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
              ? `${category.description} Full category directory listings for /categories/${slug} will be added in upcoming steps.`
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

function BusinessDetailsPlaceholder() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const business = featuredBusinesses.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!business) {
    return (
      <section className="section">
        <div className="container">
          <div
            className="card text-center fadeIn"
            style={{ maxWidth: '640px', marginInline: 'auto' }}
          >
            <span className="eyebrow">Business Details</span>
            <h1 className="section-heading">Business Not Found</h1>
            <p
              style={{
                color: 'var(--color-text-secondary)',
                marginBottom: '1.5rem',
              }}
            >
              No business matched ID <code>{id}</code>.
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

  const saved = isFavorite(business.id);
  const isOpen = business.status === 'Open';

  return (
    <section className="section">
      <div className="container">
        <div
          className="card fadeIn"
          style={{
            maxWidth: '780px',
            marginInline: 'auto',
            overflow: 'hidden',
            padding: 0,
          }}
        >
          <div
            style={{
              position: 'relative',
              aspectRatio: '16 / 8',
              backgroundColor: 'var(--color-bg-section)',
            }}
          >
            <img
              src={business.image}
              alt={business.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {business.featured && (
              <span
                className="gradient-bg"
                style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.35rem 0.8rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                <Sparkles size={13} aria-hidden="true" />
                <span>Featured</span>
              </span>
            )}
          </div>

          <div style={{ padding: '1.75rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '0.75rem',
              }}
            >
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                {business.category}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  backgroundColor: isOpen ? '#ECFDF5' : '#FEF2F2',
                  color: isOpen ? '#047857' : '#B91C1C',
                }}
              >
                <Clock size={14} aria-hidden="true" />
                <span>{business.status}</span>
              </span>
            </div>

            <h1 className="section-heading" style={{ marginBottom: '0.6rem' }}>
              {business.name}
            </h1>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                fontSize: '0.9375rem',
                color: 'var(--color-text-secondary)',
                marginBottom: '1rem',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  color: 'var(--color-text)',
                  fontWeight: 600,
                }}
              >
                <Star
                  size={16}
                  fill="#F59E0B"
                  color="#F59E0B"
                  aria-hidden="true"
                />
                <span>{business.rating.toFixed(1)}</span>
                <span
                  style={{
                    color: 'var(--color-text-secondary)',
                    fontWeight: 400,
                  }}
                >
                  ({business.reviews} reviews)
                </span>
              </span>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <MapPin
                  size={15}
                  color="var(--color-primary)"
                  aria-hidden="true"
                />
                <span>{business.location}</span>
              </span>
            </div>

            <p
              style={{
                color: 'var(--color-text-secondary)',
                marginBottom: '1.5rem',
              }}
            >
              {business.description} Full business details page for{' '}
              <code>/businesses/{business.id}</code> will be expanded in upcoming
              steps.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/" className="secondary-btn">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
              <button
                type="button"
                className={saved ? 'primary-btn' : 'secondary-btn'}
                onClick={() => toggleFavorite(business.id)}
                aria-pressed={saved}
              >
                <Heart
                  size={16}
                  fill={saved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>{saved ? 'Saved to Favorites' : 'Add to Favorites'}</span>
              </button>
            </div>
          </div>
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
            element={<RoutePlaceholder title="Businesses" path="/businesses" />}
          />
          <Route
            path="/businesses/:id"
            element={<BusinessDetailsPlaceholder />}
          />
          <Route path="/categories/:slug" element={<CategoryPlaceholder />} />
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
            element={<RoutePlaceholder title="Contact & Get a Quote" path="/contact" />}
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
