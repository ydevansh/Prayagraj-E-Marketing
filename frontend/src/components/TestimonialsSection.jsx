import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react';
import { clientTestimonials } from '../data/testimonialsData';
import '../styles/TestimonialsSection.css';

function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="section section-muted testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="testimonials__header text-center fadeIn">
          <span className="eyebrow">
            <MessageSquare size={14} aria-hidden="true" />
            <span>Client Voices</span>
          </span>
          <h2 id="testimonials-heading" className="section-heading">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="testimonials__subtitle">
            We publish only verified feedback from real businesses we have
            worked with—never fabricated reviews.
          </p>
        </div>

        {clientTestimonials.length > 0 ? (
          <div className="testimonials__grid">
            {clientTestimonials.map((item) => (
              <article key={item.id} className="card testimonial-card hoverLift">
                <p className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</p>
                <div className="testimonial-card__author">
                  <strong>{item.name}</strong>
                  <span>{item.business}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card testimonials__empty text-center fadeIn">
            <span className="testimonials__empty-icon" aria-hidden="true">
              <Sparkles size={22} />
            </span>
            <h3 className="testimonials__empty-title">
              Genuine Client Reviews Coming Soon
            </h3>
            <p className="testimonials__empty-text">
              As we partner with brands across Prayagraj on Reels, ad
              campaigns, websites, and branding, their verified testimonials
              will be featured right here.
            </p>
            <Link to="/contact" className="primary-btn testimonials__empty-btn">
              <span>Start Your Growth Journey</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default TestimonialsSection;
