import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Layers } from 'lucide-react';

function ProjectCard({ project }) {
  return (
    <article className="card project-card hoverLift">
      <Link
        to={`/case-studies/${project.slug}`}
        className="project-card__media"
        aria-label={`View ${project.clientName} case study`}
      >
        <img
          src={project.image}
          alt={`${project.clientName} — ${project.primaryFocus} mockup`}
          className="project-card__image"
          loading="lazy"
        />
        <span className="project-card__demo-badge">
          {project.demoLabel}
        </span>
      </Link>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__industry">
            <Briefcase size={13} aria-hidden="true" />
            <span>{project.industry}</span>
          </span>
          <span className="project-card__focus">{project.primaryFocus}</span>
        </div>

        <h3 className="project-card__title">
          <Link
            to={`/case-studies/${project.slug}`}
            className="project-card__title-link"
          >
            {project.clientName}
          </Link>
        </h3>

        <p className="project-card__desc">{project.description}</p>

        <div className="project-card__group">
          <span className="project-card__group-label">Services Provided</span>
          <ul className="project-card__chips">
            {project.services.map((service) => (
              <li key={service} className="project-card__chip project-card__chip--service">
                {service}
              </li>
            ))}
          </ul>
        </div>

        <div className="project-card__group">
          <span className="project-card__group-label">
            <Layers size={13} aria-hidden="true" />
            <span>Solutions &amp; Stack</span>
          </span>
          <ul className="project-card__chips">
            {project.solutions.map((solution) => (
              <li key={solution} className="project-card__chip">
                {solution}
              </li>
            ))}
          </ul>
        </div>

        <div className="project-card__footer">
          <Link
            to={`/case-studies/${project.slug}`}
            className="primary-btn project-card__cta"
          >
            <span>View Case Study</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
