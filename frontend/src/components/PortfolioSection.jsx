import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { portfolioCategories, sampleProjects } from '../data/projectsData';
import ProjectCard from './ProjectCard';
import '../styles/PortfolioSection.css';

function PortfolioSection({ showViewAll = true }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? sampleProjects
      : sampleProjects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="portfolio"
      className="section portfolio"
      aria-labelledby="portfolio-heading"
    >
      <div className="container">
        <div className="portfolio__header fadeIn">
          <div className="portfolio__header-copy">
            <span className="eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>Our Creative Work</span>
            </span>
            <h2 id="portfolio-heading" className="section-heading">
              Creative Portfolio &amp;{' '}
              <span className="portfolio__heading-accent">Sample Work</span>
            </h2>
            <p className="portfolio__subtitle">
              Real strategies, video production, ad creatives, branding, and web
              experiences built to help businesses grow online.
            </p>
          </div>

          {showViewAll && (
            <Link to="/portfolio" className="secondary-btn portfolio__view-btn">
              <span>Explore Full Portfolio</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div
          className="portfolio__filters"
          role="tablist"
          aria-label="Filter portfolio by category"
        >
          {portfolioCategories.map((category) => {
            const isSelected = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`portfolio__filter-btn ${
                  isSelected ? 'portfolio__filter-btn--active' : ''
                }`}
                onClick={() => setActiveFilter(category)}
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
          Note: Projects displayed above are clearly marked sample
          demonstrations illustrating our Reels editing, advertising, branding,
          and web design capabilities until verified client case studies are
          added.
        </p>
      </div>
    </section>
  );
}

export default PortfolioSection;
