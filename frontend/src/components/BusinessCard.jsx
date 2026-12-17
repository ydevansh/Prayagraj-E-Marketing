import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Heart, MapPin, Sparkles, Star } from 'lucide-react';

function BusinessCard({ business, isFavorite, onToggleFavorite }) {
  const isOpen = business.status === 'Open';

  return (
    <article className="card business-card hoverLift">
      <div className="business-card__media">
        <img
          src={business.image}
          alt={business.name}
          className="business-card__image"
          loading="lazy"
        />

        {business.featured && (
          <span className="business-card__featured-badge">
            <Sparkles size={12} aria-hidden="true" />
            <span>Featured</span>
          </span>
        )}

        <button
          type="button"
          className={`business-card__fav-btn ${
            isFavorite ? 'business-card__fav-btn--active' : ''
          }`}
          onClick={() => onToggleFavorite(business.id)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${business.name} from favorites`
              : `Add ${business.name} to favorites`
          }
        >
          <Heart
            size={16}
            fill={isFavorite ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="business-card__body">
        <div className="business-card__meta-top">
          <span className="business-card__category">{business.category}</span>
          <span
            className={`business-card__status ${
              isOpen
                ? 'business-card__status--open'
                : 'business-card__status--closed'
            }`}
          >
            <Clock size={12} aria-hidden="true" />
            <span>{business.status}</span>
          </span>
        </div>

        <h3 className="business-card__title">
          <Link
            to={`/businesses/${business.id}`}
            className="business-card__title-link"
          >
            {business.name}
          </Link>
        </h3>

        <div className="business-card__rating-row">
          <span className="business-card__rating">
            <Star
              size={14}
              fill="currentColor"
              className="business-card__star"
              aria-hidden="true"
            />
            <strong>{business.rating.toFixed(1)}</strong>
          </span>
          <span className="business-card__reviews">
            ({business.reviews} reviews)
          </span>
        </div>

        <p className="business-card__location">
          <MapPin
            size={14}
            className="business-card__location-icon"
            aria-hidden="true"
          />
          <span>{business.location}</span>
        </p>

        <p className="business-card__desc">{business.description}</p>

        <div className="business-card__footer">
          <Link
            to={`/businesses/${business.id}`}
            className="primary-btn business-card__details-btn"
          >
            <span>View Details</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BusinessCard;
