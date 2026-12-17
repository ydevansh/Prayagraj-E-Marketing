import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

function ServiceCard({ service }) {
  const ServiceIcon = service.icon;

  return (
    <article className="card service-card hoverLift">
      <Link
        to={`/services/${service.slug}`}
        className="service-card__media"
        aria-label={`${service.title} — Learn More`}
      >
        <img
          src={service.image}
          alt={`${service.title} visual showcase`}
          className="service-card__image"
          loading="lazy"
        />
        <span
          className={`service-card__icon service-card__icon--${service.accent}`}
          aria-hidden="true"
        >
          <ServiceIcon size={20} />
        </span>
        <span className="service-card__tag">{service.shortTag}</span>
      </Link>

      <div className="service-card__body">
        <h3 className="service-card__title">
          <Link
            to={`/services/${service.slug}`}
            className="service-card__title-link"
          >
            {service.title}
          </Link>
        </h3>

        <p className="service-card__desc">{service.shortDescription}</p>

        <ul className="service-card__benefits">
          {service.benefits.map((benefit) => (
            <li key={benefit} className="service-card__benefit">
              <Check
                size={15}
                className="service-card__check"
                aria-hidden="true"
              />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <div className="service-card__footer">
          <Link
            to={`/services/${service.slug}`}
            className="primary-btn service-card__btn"
          >
            <span>Learn More</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
