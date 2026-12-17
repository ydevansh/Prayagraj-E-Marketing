import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { pricingPackages } from '../data/pricingData';
import '../styles/PricingSection.css';

function PricingSection() {
  return (
    <section
      id="pricing"
      className="section pricing"
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        <div className="pricing__header text-center fadeIn">
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>Flexible Agency Packages</span>
          </span>
          <h2 id="pricing-heading" className="section-heading">
            Transparent <span className="gradient-text">Pricing &amp; Packages</span>
          </h2>
          <p className="pricing__subtitle">
            Choose a dedicated service package or combine Reels, ads, social
            media, and website development into a custom growth plan.
          </p>
        </div>

        <div className="pricing__grid">
          {pricingPackages.map((pkg) => (
            <article
              key={pkg.id}
              className={`card pricing-card hoverLift ${
                pkg.featured ? 'pricing-card--featured' : ''
              }`}
            >
              {pkg.badge && (
                <span className="pricing-card__badge">{pkg.badge}</span>
              )}

              <h3 className="pricing-card__title">{pkg.name}</h3>
              <p className="pricing-card__subtitle">{pkg.subtitle}</p>

              <div className="pricing-card__price-box">
                <span className="pricing-card__price">
                  {pkg.placeholderRate}
                </span>
                <span className="pricing-card__rate-note">{pkg.rateNote}</span>
              </div>

              <ul className="pricing-card__features">
                {pkg.features.map((feature) => (
                  <li key={feature} className="pricing-card__feature">
                    <Check
                      size={15}
                      className="pricing-card__check"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/contact?package=${encodeURIComponent(pkg.queryParam)}`}
                className={
                  pkg.featured
                    ? 'primary-btn pricing-card__btn'
                    : 'secondary-btn pricing-card__btn'
                }
              >
                <span>{pkg.ctaLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <div className="card pricing__custom-banner">
          <div>
            <h3 className="pricing__custom-title">
              Need a Custom All-in-One Marketing Retainer?
            </h3>
            <p className="pricing__custom-text">
              Combine Reels editing, Meta/Google Ads, branding, and website
              updates into one monthly quotation tailored to your budget.
            </p>
          </div>
          <Link
            to="/contact?package=Custom%20Growth%20Retainer"
            className="primary-btn pricing__custom-btn"
          >
            <span>Request Custom Quotation</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
