import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Compass,
  LayoutGrid,
  MapPin,
  PlusCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import '../styles/HeroSection.css';

// Demonstration statistics until live database metrics are connected
const TRUST_STATS = [
  {
    id: 'businesses',
    value: '500+',
    label: 'Listed Businesses',
    icon: Store,
  },
  {
    id: 'categories',
    value: '50+',
    label: 'Categories',
    icon: LayoutGrid,
  },
  {
    id: 'customers',
    value: '1,000+',
    label: 'Happy Customers',
    icon: Users,
  },
];

// Illustrative visual highlights for the hero showcase card
const DISCOVERY_ITEMS = [
  {
    id: 'local',
    title: 'Local Retail & Shops',
    subtitle: 'Verified neighborhood stores near you',
    badge: '4.9',
    badgeIcon: Star,
    icon: Store,
    tone: 'blue',
  },
  {
    id: 'services',
    title: 'Professional Services',
    subtitle: 'Trusted experts, clinics & consultants',
    badge: 'Verified',
    badgeIcon: ShieldCheck,
    icon: Briefcase,
    tone: 'gradient',
  },
  {
    id: 'connect',
    title: 'Direct Customer Connect',
    subtitle: 'Fast inquiries & local business growth',
    badge: 'Active',
    badgeIcon: TrendingUp,
    icon: Users,
    tone: 'indigo',
  },
];

function HeroSection() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const queryInputRef = useRef(null);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmedQuery = query.trim();
    const trimmedLocation = location.trim();

    if (!trimmedQuery && !trimmedLocation) {
      setSearchResult({
        type: 'empty',
        message: 'Enter a business, service, or location to search.',
      });
      queryInputRef.current?.focus();
      return;
    }

    setSearchResult({
      type: 'submitted',
      query: trimmedQuery,
      location: trimmedLocation,
    });
  };

  const handleClearSearch = () => {
    setQuery('');
    setLocation('');
    setSearchResult(null);
    queryInputRef.current?.focus();
  };

  const buildBusinessesUrl = () => {
    const params = new URLSearchParams();
    if (searchResult?.query) params.set('q', searchResult.query);
    if (searchResult?.location) params.set('location', searchResult.location);
    const qs = params.toString();
    return qs ? `/businesses?${qs}` : '/businesses';
  };

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__backdrop" aria-hidden="true">
        <span className="hero__glow hero__glow--blue" />
        <span className="hero__glow hero__glow--accent" />
      </div>

      <div className="container hero__grid">
        {/* Left Column: Headline, Search, CTAs & Trust Indicators */}
        <div className="hero__content fadeIn">
          <span className="eyebrow hero__eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>Prayagraj&apos;s Local Discovery Platform</span>
          </span>

          <h1 id="hero-heading" className="hero__title slideUp">
            Discover the{' '}
            <span className="gradient-text">Best Businesses &amp; Services</span>{' '}
            Near You
          </h1>

          <p className="hero__description slideUp">
            Find trusted businesses, explore professional services, and connect
            with the right people for your needs.
          </p>

          <form
            className="hero__search slideUp"
            onSubmit={handleSearchSubmit}
            role="search"
            aria-label="Search local businesses and services"
          >
            <div className="hero__field">
              <Search
                size={18}
                className="hero__field-icon"
                aria-hidden="true"
              />
              <input
                ref={queryInputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="What are you looking for?"
                aria-label="What are you looking for?"
                className="hero__input"
              />
            </div>

            <span className="hero__search-divider" aria-hidden="true" />

            <div className="hero__field">
              <MapPin
                size={18}
                className="hero__field-icon"
                aria-hidden="true"
              />
              <input
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Enter your location"
                aria-label="Enter your location"
                className="hero__input"
              />
            </div>

            <button type="submit" className="primary-btn hero__search-btn">
              <Search size={17} aria-hidden="true" />
              <span>Search</span>
            </button>
          </form>

          {searchResult && (
            <div
              className={`hero__search-feedback fadeIn ${
                searchResult.type === 'empty'
                  ? 'hero__search-feedback--warning'
                  : ''
              }`}
              role="status"
              aria-live="polite"
            >
              {searchResult.type === 'empty' ? (
                <span>{searchResult.message}</span>
              ) : (
                <div className="hero__search-feedback-body">
                  <span>
                    Search preview ready
                    {searchResult.query ? (
                      <>
                        {' '}
                        for <strong>&ldquo;{searchResult.query}&rdquo;</strong>
                      </>
                    ) : null}
                    {searchResult.location ? (
                      <>
                        {' '}
                        in <strong>{searchResult.location}</strong>
                      </>
                    ) : null}
                    .
                  </span>
                  <Link
                    to={buildBusinessesUrl()}
                    className="hero__search-feedback-link"
                  >
                    Open directory <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              )}

              <button
                type="button"
                className="hero__search-clear"
                onClick={handleClearSearch}
                aria-label="Clear search"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="hero__actions slideUp">
            <Link to="/businesses" className="primary-btn hero__cta-btn">
              <span>Explore Businesses</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <Link to="/contact" className="secondary-btn hero__cta-btn">
              <PlusCircle size={17} aria-hidden="true" />
              <span>List Your Business</span>
            </Link>
          </div>

          <ul className="hero__trust slideUp" aria-label="Platform highlights">
            {TRUST_STATS.map((stat) => {
              const StatIcon = stat.icon;
              return (
                <li key={stat.id} className="hero__trust-item">
                  <span className="hero__trust-icon" aria-hidden="true">
                    <StatIcon size={18} />
                  </span>
                  <div className="hero__trust-text">
                    <strong className="hero__trust-value">{stat.value}</strong>
                    <span className="hero__trust-label">{stat.label}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Column: Local Business & Service Discovery Visual Composition */}
        <div className="hero__visual fadeIn" aria-hidden="true">
          <div className="hero__visual-frame">
            <div className="hero__float-badge hero__float-badge--top float">
              <span className="hero__float-icon hero__float-icon--blue">
                <CheckCircle2 size={16} />
              </span>
              <div>
                <span className="hero__float-title">Trusted Local Network</span>
                <span className="hero__float-sub">Prayagraj &amp; Nearby</span>
              </div>
            </div>

            <div className="card hero__showcase">
              <div className="hero__showcase-header">
                <div className="hero__showcase-title-group">
                  <span className="hero__showcase-dot" />
                  <span className="hero__showcase-heading">
                    Local Discovery Hub
                  </span>
                </div>
                <span className="hero__showcase-pill">
                  <Compass size={14} />
                  <span>Explore Nearby</span>
                </span>
              </div>

              <div className="hero__showcase-list">
                {DISCOVERY_ITEMS.map((item) => {
                  const ItemIcon = item.icon;
                  const BadgeIcon = item.badgeIcon;
                  return (
                    <div
                      key={item.id}
                      className="hero__showcase-row hoverLift"
                    >
                      <span
                        className={`hero__row-icon hero__row-icon--${item.tone}`}
                      >
                        <ItemIcon size={19} />
                      </span>

                      <div className="hero__row-body">
                        <span className="hero__row-title">{item.title}</span>
                        <span className="hero__row-sub">{item.subtitle}</span>
                      </div>

                      <span className="hero__row-badge">
                        <BadgeIcon size={13} />
                        <span>{item.badge}</span>
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="hero__showcase-footer">
                <span className="hero__showcase-footer-label">
                  Built for local growth &amp; verified connections
                </span>
                <span className="hero__showcase-bars">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            </div>

            <div className="hero__float-badge hero__float-badge--bottom float">
              <span className="hero__float-icon gradient-bg">
                <Sparkles size={15} />
              </span>
              <div>
                <span className="hero__float-title">Fast Discovery</span>
                <span className="hero__float-sub">Connect in seconds</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
