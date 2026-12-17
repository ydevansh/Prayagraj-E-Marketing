import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { sampleProjects } from '../data/projectsData';
import ProjectCard from './ProjectCard';
import '../styles/SuccessStoriesSection.css';

function SuccessStoriesSection() {
  return (
    <section
      className="section stories"
      aria-labelledby="success-stories-heading"
    >
      <div className="container">
        <div className="stories__header fadeIn">
          <div className="stories__header-copy">
            <span className="eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>Our Success Stories</span>
            </span>
            <h2 id="success-stories-heading" className="section-heading">
              Businesses We&apos;ve{' '}
              <span className="stories__heading-accent">Helped Grow</span>
            </h2>
            <p className="stories__subtitle">
              Real strategies, creative solutions and digital experiences that
              help businesses build a stronger online presence.
            </p>
          </div>

          <Link to="/portfolio" className="secondary-btn stories__portfolio-btn">
            <span>Explore Full Portfolio</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="stories__grid">
          {sampleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <p className="stories__demo-note">
          Note: The projects shown above are clearly labeled demonstration
          case studies illustrating our design, branding, and digital marketing
          capabilities until live client portfolios are published.
        </p>
      </div>
    </section>
  );
}

export default SuccessStoriesSection;
