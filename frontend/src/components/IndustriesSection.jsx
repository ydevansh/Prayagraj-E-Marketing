import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase } from 'lucide-react';
import { targetIndustries } from '../data/industriesData';
import '../styles/IndustriesSection.css';

function IndustriesSection() {
  return (
    <section
      id="industries"
      className="section industries"
      aria-labelledby="industries-heading"
    >
      <div className="container">
        <div className="industries__header text-center fadeIn">
          <span className="eyebrow">
            <Briefcase size={14} aria-hidden="true" />
            <span>Target Client Sectors</span>
          </span>
          <h2 id="industries-heading" className="section-heading">
            Industries <span className="gradient-text">We Serve</span>
          </h2>
          <p className="industries__subtitle">
            We partner with local businesses, professionals, and startups across
            Prayagraj—tailoring our reels, ads, websites, and branding to how
            your customers discover and choose you.
          </p>
        </div>

        <div className="industries__grid">
          {targetIndustries.map((industry) => {
            const IconComponent = industry.icon;
            return (
              <article
                key={industry.id}
                className="card industry-card hoverLift"
              >
                <div className="industry-card__top">
                  <span
                    className={`industry-card__icon industry-card__icon--${industry.tone}`}
                    aria-hidden="true"
                  >
                    <IconComponent size={22} />
                  </span>
                  <h3 className="industry-card__title">{industry.name}</h3>
                </div>

                <p className="industry-card__desc">{industry.howWeHelp}</p>

                <ul className="industry-card__services">
                  {industry.recommendedServices.map((service) => (
                    <li key={service} className="industry-card__tag">
                      {service}
                    </li>
                  ))}
                </ul>

                <div className="industry-card__footer">
                  <Link
                    to={`/contact?industry=${encodeURIComponent(industry.name)}`}
                    className="industry-card__link"
                  >
                    <span>Discuss Your Growth Plan</span>
                    <ArrowRight size={15} aria-hidden="true" />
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

export default IndustriesSection;
