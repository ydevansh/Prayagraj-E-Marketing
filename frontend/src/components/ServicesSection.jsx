import { Link } from 'react-router-dom';
import { ArrowRight, Check, Layers } from 'lucide-react';
import { coreServices } from '../data/servicesData';
import '../styles/ServicesSection.css';

function ServicesSection() {
  return (
    <section
      id="services"
      className="section services"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="services__header text-center fadeIn">
          <span className="eyebrow">
            <Layers size={14} aria-hidden="true" />
            <span>Our Core Services</span>
          </span>
          <h2 id="services-heading" className="section-heading">
            Digital Marketing Services Built for{' '}
            <span className="gradient-text">Real Business Growth</span>
          </h2>
          <p className="services__subtitle">
            From scroll-stopping Reels and paid advertising to high-converting
            websites and brand design, we handle everything your business needs
            to stand out online.
          </p>
        </div>

        <div className="services__grid">
          {coreServices.map((service) => {
            const ServiceIcon = service.icon;
            return (
              <article key={service.id} className="card service-card hoverLift">
                <div className="service-card__top">
                  <span
                    className={`service-card__icon service-card__icon--${service.accent}`}
                    aria-hidden="true"
                  >
                    <ServiceIcon size={24} />
                  </span>
                  <span className="service-card__tag">{service.shortTag}</span>
                </div>

                <h3 className="service-card__title">{service.title}</h3>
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
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
