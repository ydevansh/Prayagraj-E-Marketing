import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Compass,
  Layers,
  Sparkles,
} from 'lucide-react';
import { sampleProjects } from '../data/projectsData';
import '../styles/CaseStudyDetails.css';

function CaseStudyDetails() {
  const { slug } = useParams();
  const project = sampleProjects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <section className="section case-study">
        <div className="container">
          <div className="card text-center case-study__not-found fadeIn">
            <span className="eyebrow">Case Study</span>
            <h1 className="section-heading">Project Not Found</h1>
            <p className="case-study__not-found-text">
              We could not find a demonstration project for{' '}
              <code>{slug}</code>.
            </p>
            <Link to="/" className="secondary-btn">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <article className="section case-study">
      <div className="container">
        <div className="case-study__topbar fadeIn">
          <Link to="/" className="case-study__back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <span className="case-study__demo-pill">
            <Sparkles size={13} aria-hidden="true" />
            <span>{project.demoLabel}</span>
          </span>
        </div>

        <header className="case-study__hero fadeIn">
          <div className="case-study__hero-copy">
            <span className="eyebrow">
              <Briefcase size={14} aria-hidden="true" />
              <span>{project.industry}</span>
            </span>
            <h1 className="case-study__title">{project.clientName}</h1>
            <p className="case-study__lead">{project.description}</p>
          </div>

          <div className="case-study__media">
            <img
              src={project.image}
              alt={`${project.clientName} — ${project.primaryFocus} visual mockup`}
              className="case-study__image"
            />
          </div>
        </header>

        <div className="case-study__details-grid">
          <div className="case-study__main">
            <section className="card case-study__panel">
              <h2 className="case-study__panel-title">
                <Compass size={19} aria-hidden="true" />
                <span>The Challenge</span>
              </h2>
              <p className="case-study__panel-text">{project.challenge}</p>
            </section>

            <section className="card case-study__panel">
              <h2 className="case-study__panel-title">
                <Sparkles size={19} aria-hidden="true" />
                <span>Our Strategy &amp; Solution</span>
              </h2>
              <p className="case-study__panel-text">{project.approach}</p>
            </section>

            <section className="card case-study__panel">
              <h2 className="case-study__panel-title">
                <CheckCircle2 size={19} aria-hidden="true" />
                <span>Key Deliverables</span>
              </h2>
              <ul className="case-study__deliverables">
                {project.deliverables.map((item) => (
                  <li key={item} className="case-study__deliverable-item">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="case-study__sidebar">
            <div className="card case-study__meta-card">
              <div className="case-study__meta-block">
                <h3 className="case-study__meta-heading">Primary Focus</h3>
                <p className="case-study__meta-value">
                  {project.primaryFocus}
                </p>
              </div>

              <div className="case-study__meta-block">
                <h3 className="case-study__meta-heading">Services Provided</h3>
                <ul className="project-card__chips">
                  {project.services.map((service) => (
                    <li
                      key={service}
                      className="project-card__chip project-card__chip--service"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="case-study__meta-block">
                <h3 className="case-study__meta-heading">
                  <Layers size={14} aria-hidden="true" />
                  <span>Technologies &amp; Tools</span>
                </h3>
                <ul className="project-card__chips">
                  {project.solutions.map((solution) => (
                    <li key={solution} className="project-card__chip">
                      {solution}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card case-study__cta-card">
              <h3 className="case-study__cta-title">
                Want to grow your brand online?
              </h3>
              <p className="case-study__cta-text">
                Partner with Prayagraj E-Marketing for tailored website design,
                branding, and digital growth campaigns.
              </p>
              <Link to="/contact" className="primary-btn case-study__cta-btn">
                <span>Start Your Project</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        <p className="case-study__disclaimer">
          Demonstration Showcase: This case study outlines a sample agency
          engagement model to illustrate Prayagraj E-Marketing&apos;s workflow
          until verified client work is added.
        </p>
      </div>
    </article>
  );
}

export default CaseStudyDetails;
