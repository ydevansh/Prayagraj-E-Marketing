import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
} from 'lucide-react';
import { clientTestimonials } from '../data/testimonialsData';
import TestimonialCard from './TestimonialCard';
import '../styles/TestimonialsSection.css';

function getVisibleCardsCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function TestimonialsSection() {
  const total = clientTestimonials.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(getVisibleCardsCount);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCardsCount());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const goNext = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (total <= 1 || isPaused) return undefined;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (prefersReducedMotion) return undefined;

    const timer = window.setInterval(goNext, 5000);
    return () => window.clearInterval(timer);
  }, [total, isPaused, goNext]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (event) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const delta = startX - endX;
      if (Math.abs(delta) >= 40) {
        if (delta > 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const maxOffset = Math.max(0, total - visibleCount);
  const slideIndex = Math.min(activeIndex, maxOffset);

  return (
    <section
      id="testimonials"
      className="section testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="testimonials__header text-center fadeIn">
          <span className="eyebrow">
            <MessageSquare size={14} aria-hidden="true" />
            <span>CLIENT TESTIMONIALS</span>
          </span>
          <h2 id="testimonials-heading" className="section-heading">
            What Our Clients{' '}
            <span className="gradient-text">Say About Us</span>
          </h2>
          <p className="testimonials__subtitle">
            Discover how our creative solutions help businesses strengthen their
            online presence.
          </p>
        </div>

        <div
          className="testimonials__carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials slider"
        >
          <div className="testimonials__viewport">
            <div
              className="testimonials__track"
              style={{
                '--visible-cards': visibleCount,
                '--slide-index': slideIndex,
              }}
            >
              {clientTestimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="testimonials__slide">
                  <TestimonialCard
                    testimonial={testimonial}
                    isActive={index === activeIndex}
                    onSelect={() => setActiveIndex(index)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="testimonials__controls">
            <button
              type="button"
              className="testimonials__nav-btn"
              onClick={goPrev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <div
              className="testimonials__dots"
              role="tablist"
              aria-label="Testimonial slides"
            >
              {clientTestimonials.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View testimonial ${idx + 1} of ${total}`}
                    className={`testimonials__dot ${
                      isSelected ? 'testimonials__dot--active' : ''
                    }`}
                    onClick={() => setActiveIndex(idx)}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className="testimonials__nav-btn"
              onClick={goNext}
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="testimonials__demo-note">
          Note: The testimonials above are clearly labeled sample placeholders
          demonstrating feedback presentation until verified client reviews are
          collected.
        </p>

        <div className="card testimonials__cta-banner fadeIn">
          <div className="testimonials__cta-copy">
            <h3 className="testimonials__cta-title">
              Ready to Grow Your Business?
            </h3>
            <p className="testimonials__cta-text">
              Let&apos;s work together to build a stronger digital presence for
              your brand.
            </p>
          </div>

          <Link to="/contact" className="primary-btn testimonials__cta-btn">
            <span>Get Started Today</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
