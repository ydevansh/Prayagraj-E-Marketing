import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import {
  whyChooseUsFeatures,
  whyTrustHighlights,
} from '../data/featuresData';
import webDesignMockup from '../assets/projects/web-design-mockup.jpg';
import socialCampaignMockup from '../assets/projects/social-campaign-mockup.jpg';
import reelsEditingMockup from '../assets/projects/reels-editing-mockup.svg';
import digitalMarketingMockup from '../assets/projects/digital-marketing-mockup.jpg';
import brandingMockup from '../assets/projects/branding-mockup.jpg';
import '../styles/WhyChooseUsSection.css';

const VISUAL_PREVIEWS = [
  {
    id: 'website-mockups',
    label: 'Website Design Mockups',
    image: webDesignMockup,
    alt: 'Responsive business website design mockup',
    featured: true,
  },
  {
    id: 'marketing-dashboard',
    label: 'Marketing Dashboard Mockup',
    image: digitalMarketingMockup,
    alt: 'Digital marketing analytics dashboard mockup',
  },
  {
    id: 'social-creatives',
    label: 'Social Media Creatives',
    image: socialCampaignMockup,
    alt: 'Social media campaign post creatives mockup',
  },
  {
    id: 'video-previews',
    label: 'Video Editing Previews',
    image: reelsEditingMockup,
    alt: 'Short-form Reels and video editing preview',
  },
  {
    id: 'ad-visuals',
    label: 'Ad & Brand Visuals',
    image: brandingMockup,
    alt: 'Advertisement campaign and brand design mockup',
  },
];

function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="section section-muted why"
      aria-labelledby="why-choose-us-heading"
    >
      <div className="container">
        <div className="why__grid">
          {/* Left Side: Agency Visual Mockups Collage */}
          <div className="why__visual fadeIn">
            <div className="why__collage-card">
              <div className="why__collage-header">
                <span className="why__collage-title">
                  Creative &amp; Performance Showcase
                </span>
                <span className="why__collage-badge">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>Agency Studio</span>
                </span>
              </div>

              <div className="why__collage-grid">
                {VISUAL_PREVIEWS.map((item) => (
                  <figure
                    key={item.id}
                    className={`why__preview-tile ${
                      item.featured ? 'why__preview-tile--featured' : ''
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="why__preview-img"
                      loading="lazy"
                    />
                    <figcaption className="why__preview-label">
                      {item.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Heading, Copy & Six Benefits */}
          <div className="why__content fadeIn">
            <span className="eyebrow">WHY CHOOSE US</span>
            <p className="why__brand-kicker">
              Why Choose Prayagraj E-Marketing?
            </p>
            <h2 id="why-choose-us-heading" className="section-heading">
              Your Growth Is{' '}
              <span className="gradient-text">Our Priority</span>
            </h2>
            <p className="why__subtitle">
              We combine creativity, technology and digital marketing strategies
              to help businesses build a stronger online presence and reach more
              customers.
            </p>

            <div className="why__benefits-grid">
              {whyChooseUsFeatures.map((feature) => {
                const IconComponent = feature.icon;
                return (
                  <article
                    key={feature.id}
                    className="card why-card hoverLift"
                  >
                    <span
                      className={`why-card__icon why-card__icon--${feature.tone}`}
                      aria-hidden="true"
                    >
                      <IconComponent size={20} />
                    </span>
                    <div className="why-card__body">
                      <h3 className="why-card__title">{feature.title}</h3>
                      <p className="why-card__desc">{feature.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Trust Elements */}
        <ul className="why__trust-strip fadeIn" aria-label="Agency commitments">
          {whyTrustHighlights.map((item) => {
            const HighlightIcon = item.icon;
            return (
              <li key={item.id} className="why__trust-item">
                <span className="why__trust-icon" aria-hidden="true">
                  <HighlightIcon size={18} />
                </span>
                <span className="why__trust-label">{item.label}</span>
              </li>
            );
          })}
        </ul>

        {/* Call To Action */}
        <div className="card why__cta-banner fadeIn">
          <div className="why__cta-copy">
            <h3 className="why__cta-title">
              Ready to Take Your Business to the Next Level?
            </h3>
            <p className="why__cta-text">
              Let&apos;s build a digital strategy that helps your business stand
              out.
            </p>
          </div>
          <Link
            to="/contact?intent=consultation"
            className="primary-btn why__cta-btn"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
