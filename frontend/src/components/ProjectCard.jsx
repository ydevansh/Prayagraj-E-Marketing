import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function ProjectCard({ project }) {
  return (
    <article className="card project-card hoverLift">
      <Link
        to={`/portfolio/${project.slug}`}
        className="project-card__media"
        aria-label={`View ${project.title} project details`}
      >
        <img
          src={project.image}
          alt={`${project.title} preview mockup`}
          className="project-card__image"
          loading="lazy"
        />
        <span className="project-card__demo-badge">{project.demoLabel}</span>
      </Link>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__category">{project.category}</span>
        </div>

        <h3 className="project-card__title">
          <Link
            to={`/portfolio/${project.slug}`}
            className="project-card__title-link"
          >
            {project.title}
          </Link>
        </h3>

        <p className="project-card__desc">{project.shortDescription}</p>

        <div className="project-card__footer">
          <Link
            to={`/portfolio/${project.slug}`}
            className="primary-btn project-card__cta"
          >
            <span>View Project</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
