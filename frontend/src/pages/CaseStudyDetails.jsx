import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Images,
  Layers,
  Sparkles,
} from 'lucide-react';
import { sampleProjects } from '../data/projectsData';
import '../styles/CaseStudyDetails.css';

function ProjectDetailsContent({ project }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const galleryItems = project.gallery || [
    { src: project.image, caption: `${project.title} Preview` },
  ];
  const activeSlide = galleryItems[selectedIndex] || galleryItems[0];

  return (
    <article className="section case-study">
      <div className="container">
        <div className="case-study__topbar fadeIn">
          <Link to="/portfolio" className="case-study__back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <span className="case-study__demo-pill">
            <Sparkles size={13} aria-hidden="true" />
            <span>{project.demoLabel} • Demonstration Project</span>
          </span>
        </div>

        <header className="case-study__hero fadeIn">
          <div className="case-study__hero-copy">
            <span className="eyebrow">
              <Layers size={14} aria-hidden="true" />
              <span>{project.category}</span>
            </span>
            <h1 className="case-study__title">{project.title}</h1>
            <p className="case-study__lead">{project.fullDescription}</p>
          </div>

          <div className="case-study__media">
            <img
              src={activeSlide.src}
              alt={`${project.title} — ${activeSlide.caption}`}
              className="case-study__image"
            />
          </div>
          <p className="case-study__active-caption">{activeSlide.caption}</p>
        </header>

        <div className="case-study__details-grid">
          <div className="case-study__main">
            <section className="card case-study__panel">
              <h2 className="case-study__panel-title">
                <Compass size={19} aria-hidden="true" />
                <span>Creative Approach</span>
              </h2>
              <p className="case-study__panel-text">
                {project.creativeApproach}
              </p>
            </section>

            <section className="card case-study__panel">
              <h2 className="case-study__panel-title">
                <Images size={19} aria-hidden="true" />
                <span>Project Gallery</span>
              </h2>

              <div className="case-study__gallery">
                {galleryItems.map((item, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={item.caption}
                      type="button"
                      className={`case-study__gallery-item ${
                        isActive ? 'case-study__gallery-item--active' : ''
                      }`}
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`View gallery preview: ${item.caption}`}
                      aria-pressed={isActive}
                    >
                      <div className="case-study__gallery-thumb">
                        <img src={item.src} alt={item.caption} loading="lazy" />
                      </div>
                      <span className="case-study__gallery-caption">
                        {item.caption}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          <aside className="case-study__sidebar">
            <div className="card case-study__meta-card">
              <div className="case-study__meta-block">
                <h3 className="case-study__meta-heading">Project Category</h3>
                <p className="case-study__meta-value">{project.category}</p>
              </div>

              <div className="case-study__meta-block">
                <h3 className="case-study__meta-heading">Services Involved</h3>
                <ul className="case-study__services-list">
                  {project.servicesInvolved.map((service) => (
                    <li key={service} className="case-study__service-item">
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card case-study__cta-card">
              <h3 className="case-study__cta-title">
                Want Work Like This for Your Business?
              </h3>
              <p className="case-study__cta-text">
                Let&apos;s create something amazing for your brand with custom
                Reels, designs, ads, or web development.
              </p>
              <Link
                to={`/contact?service=${encodeURIComponent(project.category)}&intent=quote`}
                className="primary-btn case-study__cta-btn"
              >
                <span>Start Your Project</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        <p className="case-study__disclaimer">
          Demonstration Project Notice: This sample project demonstrates
          Prayagraj E-Marketing&apos;s creative workflow and design capabilities
          and does not represent published client campaign metrics.
        </p>
      </div>
    </article>
  );
}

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
            <span className="eyebrow">Portfolio Project</span>
            <h1 className="section-heading">Project Not Found</h1>
            <p className="case-study__not-found-text">
              We could not find a demonstration project for{' '}
              <code>{slug}</code>.
            </p>
            <Link to="/portfolio" className="secondary-btn">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return <ProjectDetailsContent key={project.slug} project={project} />;
}

export default CaseStudyDetails;
