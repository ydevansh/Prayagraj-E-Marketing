import { Quote, Star } from 'lucide-react';

function TestimonialCard({ testimonial, isActive, onSelect }) {
  const stars = Array.from({ length: testimonial.rating }, (_, idx) => idx);

  return (
    <article
      className={`card testimonial-card hoverLift ${
        isActive ? 'testimonial-card--active' : ''
      }`}
      onClick={onSelect}
    >
      <div className="testimonial-card__top">
        <div
          className="testimonial-card__stars"
          aria-label={`${testimonial.rating} out of 5 stars (sample rating)`}
        >
          {stars.map((starIdx) => (
            <Star
              key={starIdx}
              size={15}
              fill="currentColor"
              className="testimonial-card__star"
              aria-hidden="true"
            />
          ))}
        </div>

        <span className="testimonial-card__demo-badge">
          {testimonial.demoLabel}
        </span>
      </div>

      <div className="testimonial-card__quote-wrap">
        <Quote
          size={24}
          className="testimonial-card__quote-icon"
          aria-hidden="true"
        />
        <p className="testimonial-card__quote">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      <div className="testimonial-card__author">
        <img
          src={testimonial.avatar}
          alt={`${testimonial.name} avatar`}
          className="testimonial-card__avatar"
        />
        <div className="testimonial-card__author-info">
          <strong className="testimonial-card__name">{testimonial.name}</strong>
          <span className="testimonial-card__business">
            {testimonial.business}
          </span>
        </div>
      </div>
    </article>
  );
}

export default TestimonialCard;
