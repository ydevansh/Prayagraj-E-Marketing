import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { featuredBusinesses } from '../data/businessesData';
import { useFavorites } from '../hooks/useFavorites';
import BusinessCard from './BusinessCard';
import '../styles/FeaturedBusinessesSection.css';

function FeaturedBusinessesSection() {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <section
      className="section section-muted featured"
      aria-labelledby="featured-businesses-heading"
    >
      <div className="container">
        <div className="featured__header fadeIn">
          <div className="featured__header-copy">
            <span className="eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>Top Local Listings</span>
            </span>
            <h2 id="featured-businesses-heading" className="section-heading">
              Featured <span className="gradient-text">Businesses</span>
            </h2>
            <p className="featured__subtitle">
              Explore some of the most popular and trusted businesses in your
              area.
            </p>
          </div>

          <Link to="/businesses" className="secondary-btn featured__view-all">
            <span>View All Businesses</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="featured__grid">
          {featuredBusinesses.map((business) => (
            <BusinessCard
              key={business.id}
              business={business}
              isFavorite={isFavorite(business.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedBusinessesSection;
