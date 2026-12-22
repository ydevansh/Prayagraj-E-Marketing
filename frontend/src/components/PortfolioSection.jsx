import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { portfolioCategories, sampleProjects } from '../data/projectsData';
import ProjectCard from './ProjectCard';
import '../styles/PortfolioSection.css';

function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects =
    activeCategory === 'All Projects'
      ? sampleProjects
      : sampleProjects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="section portfolio"
      aria-labelledby="portfolio-heading"
    >
      <div className="container">
        <div className="portfolio__header text-center fadeIn">
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>OUR PORTFOLIO</span>
          </span>
          <h2 id="portfolio-heading" className="section-heading">
            Creativity That Makes Businesses{' '}
            <span className="portfolio__heading-accent">Stand Out</span>
          </h2>
          <p className="portfolio__subtitle">
            Explore our creative work, digital experiences and marketing
            solutions designed to help businesses build a stronger online
            presence.
          </p>
        </div>

        <div
          className="portfolio__filters"
          role="tablist"
          aria-label="Filter portfolio by category"
        >
          {portfolioCategories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`portfolio__filter-btn ${
                  isSelected ? 'portfolio__filter-btn--active' : ''
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="portfolio__grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <p className="portfolio__demo-note">
          Sample Showcase: The 12 projects above are demonstration concepts
          illustrating Prayagraj E-Marketing&apos;s creative and technical work
          until verified client projects are added.
        </p>

        <div className="card portfolio__cta-banner fadeIn">
          <div className="portfolio__cta-copy">
            <h3 className="portfolio__cta-title">
              Want Work Like This for Your Business?
            </h3>
            <p className="portfolio__cta-text">
              Let&apos;s create something amazing for your brand.
            </p>
          </div>

          <Link
            to="/contact?intent=quote"
            className="primary-btn portfolio__cta-btn"
          >
            <span>Start Your Project</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PortfolioSection;
