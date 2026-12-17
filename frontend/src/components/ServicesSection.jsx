import { Link } from 'react-router-dom';
import { Layers, PhoneCall, Sparkles } from 'lucide-react';
import { coreServices } from '../data/servicesData';
import ServiceCard from './ServiceCard';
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
            <span>WHAT WE DO</span>
          </span>
          <h2 id="services-heading" className="section-heading">
            Everything Your Business Needs to{' '}
            <span className="services__heading-accent">Grow Online</span>
          </h2>
          <p className="services__subtitle">
            From creative content to powerful digital campaigns, we provide
            everything your business needs to build a strong online presence.
          </p>
        </div>

        <div className="services__grid">
          {coreServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="card services__cta-banner fadeIn">
          <div className="services__cta-copy">
            <span className="services__cta-badge">
              <Sparkles size={13} aria-hidden="true" />
              <span>Free Strategy Guidance</span>
            </span>
            <h3 className="services__cta-title">
              Not Sure What Your Business Needs?
            </h3>
            <p className="services__cta-text">
              Let&apos;s discuss your goals and find the right digital solution
              for your business.
            </p>
          </div>

          <Link
            to="/contact?intent=consultation"
            className="primary-btn services__cta-btn"
          >
            <PhoneCall size={17} aria-hidden="true" />
            <span>Get Free Consultation</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
