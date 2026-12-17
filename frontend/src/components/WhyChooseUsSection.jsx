import { Award } from 'lucide-react';
import { whyChooseUsFeatures } from '../data/featuresData';
import '../styles/WhyChooseUsSection.css';

function WhyChooseUsSection() {
  return (
    <section
      className="section section-muted why"
      aria-labelledby="why-choose-us-heading"
    >
      <div className="container">
        <div className="why__header text-center fadeIn">
          <span className="eyebrow">
            <Award size={14} aria-hidden="true" />
            <span>Why Partner With Us</span>
          </span>
          <h2 id="why-choose-us-heading" className="section-heading">
            Why Choose{' '}
            <span className="gradient-text">Prayagraj E-Marketing?</span>
          </h2>
          <p className="why__subtitle">
            We combine creative video production, targeted advertising, and
            modern web design to help businesses win customers online.
          </p>
        </div>

        <div className="why__grid">
          {whyChooseUsFeatures.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <article key={feature.id} className="card why-card hoverLift">
                <div className="why-card__top">
                  <span
                    className={`why-card__icon why-card__icon--${feature.tone}`}
                    aria-hidden="true"
                  >
                    <IconComponent size={24} />
                  </span>
                  <span className="why-card__step" aria-hidden="true">
                    {feature.number}
                  </span>
                </div>

                <h3 className="why-card__title">{feature.title}</h3>
                <p className="why-card__desc">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
