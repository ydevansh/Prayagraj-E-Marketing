import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import { getWhatsAppEnquiryUrl, siteConfig } from '../config/siteConfig';
import { WhatsAppIcon } from '../components/SocialIcons';
import { coreServices } from '../data/servicesData';
import '../styles/ServiceDetails.css';

function ServiceDetails() {
  const { slug } = useParams();
  const service = coreServices.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <section className="section service-details">
        <div className="container">
          <div className="card text-center service-details__empty fadeIn">
            <span className="eyebrow">Service Details</span>
            <h1 className="section-heading">Service Not Found</h1>
            <p className="service-details__empty-text">
              We could not find a service matching <code>{slug}</code>.
            </p>
            <Link to="/services" className="secondary-btn">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Explore All Services</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const ServiceIcon = service.icon;

  return (
    <article className="section service-details">
      <div className="container">
        <div className="service-details__topbar fadeIn">
          <Link to="/services" className="service-details__back">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>All Services</span>
          </Link>
          <span className="eyebrow" style={{ marginBottom: 0 }}>
            {service.shortTag}
          </span>
        </div>

        <div className="service-details__grid">
          <div className="service-details__main">
            <div className="card service-details__hero-card fadeIn">
              <div className="service-details__media">
                <img
                  src={service.image}
                  alt={`${service.title} visual showcase`}
                  className="service-details__image"
                />
              </div>

              <div className="service-details__hero-body">
                <div className="service-details__title-row">
                  <span
                    className={`service-details__icon service-details__icon--${service.accent}`}
                    aria-hidden="true"
                  >
                    <ServiceIcon size={24} />
                  </span>
                  <h1 className="service-details__title">{service.title}</h1>
                </div>

                <p className="service-details__lead">
                  {service.fullDescription}
                </p>

                <div className="service-details__ideal">
                  <strong>Ideal for:</strong> {service.idealFor}
                </div>
              </div>
            </div>

            <div className="service-details__panels">
              <section className="card service-details__panel">
                <h2 className="service-details__panel-title">
                  <Sparkles size={18} aria-hidden="true" />
                  <span>What&apos;s Included</span>
                </h2>
                <ul className="service-details__list">
                  {service.benefits.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="card service-details__panel">
                <h2 className="service-details__panel-title">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Key Deliverables</span>
                </h2>
                <ul className="service-details__list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <aside className="service-details__sidebar">
            <div className="card service-details__cta-card">
              <h2>Ready to Get Started?</h2>
              <p>
                Book a free consultation for <strong>{service.title}</strong>{' '}
                and receive a customized scope and quotation for your business.
              </p>

              <div className="service-details__cta-actions">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="primary-btn"
                >
                  <PhoneCall size={16} aria-hidden="true" />
                  <span>Get Free Consultation</span>
                </Link>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}&intent=quote`}
                  className="secondary-btn"
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>

                <a
                  href={getWhatsAppEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-details__whatsapp-btn"
                >
                  <WhatsAppIcon size={16} />
                  <span>{siteConfig.whatsappCta.label}</span>
                </a>
              </div>
            </div>

            <div className="card service-details__other-card">
              <h3>Explore Other Services</h3>
              <ul>
                {coreServices
                  .filter((item) => item.slug !== service.slug)
                  .map((other) => (
                    <li key={other.id}>
                      <Link to={`/services/${other.slug}`}>
                        <span>{other.title}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

export default ServiceDetails;
