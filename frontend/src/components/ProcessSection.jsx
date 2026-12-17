import { Zap } from 'lucide-react';
import { workingProcessSteps } from '../data/processData';
import '../styles/ProcessSection.css';

function ProcessSection() {
  return (
    <section
      id="process"
      className="section section-muted process"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="process__header text-center fadeIn">
          <span className="eyebrow">
            <Zap size={14} aria-hidden="true" />
            <span>How We Work</span>
          </span>
          <h2 id="process-heading" className="section-heading">
            Our Working <span className="gradient-text">Process</span>
          </h2>
          <p className="process__subtitle">
            A clear, collaborative 4-step workflow designed to turn your brand
            story into consistent customer enquiries.
          </p>
        </div>

        <div className="process__grid">
          {workingProcessSteps.map((item) => {
            const StepIcon = item.icon;
            return (
              <article key={item.id} className="card process-card hoverLift">
                <div className="process-card__top">
                  <span className="process-card__icon" aria-hidden="true">
                    <StepIcon size={22} />
                  </span>
                  <span className="process-card__step">{item.step}</span>
                </div>
                <h3 className="process-card__title">{item.title}</h3>
                <p className="process-card__desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
