import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  X,
} from 'lucide-react';
import { blogCategories, blogPosts } from '../data/blogData';
import '../styles/BlogSection.css';

function BlogSection({ showAllLink = false }) {
  const [activeCategory, setActiveCategory] = useState('All Insights');
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts =
    activeCategory === 'All Insights'
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  useEffect(() => {
    if (!selectedPost) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedPost(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedPost]);

  return (
    <section
      id="blog"
      className="section blog"
      aria-labelledby="blog-heading"
    >
      <div className="container">
        <div className="blog__header fadeIn">
          <div className="blog__header-copy">
            <span className="eyebrow">
              <FileText size={14} aria-hidden="true" />
              <span>INSIGHTS &amp; CREATIVE STORIES</span>
            </span>
            <h2 id="blog-heading" className="section-heading">
              From Our Blog &amp;{' '}
              <span className="gradient-text">Creative Studio</span>
            </h2>
            <p className="blog__subtitle">
              Visual campaign guides, growth tips, and behind-the-scenes
              marketing stories from Prayagraj E-Marketing.
            </p>
          </div>

          {showAllLink && (
            <Link to="/blog" className="secondary-btn blog__all-btn">
              <span>View All Insights</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div
          className="blog__filters"
          role="tablist"
          aria-label="Filter blog posts by topic"
        >
          {blogCategories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`blog__filter-btn ${
                  isSelected ? 'blog__filter-btn--active' : ''
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="blog__grid">
          {filteredPosts.map((post) => (
            <article key={post.id} className="card blog-card hoverLift">
              <button
                type="button"
                className="blog-card__media"
                onClick={() => setSelectedPost(post)}
                aria-label={`Open full poster and story: ${post.title}`}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="blog-card__image"
                  loading="lazy"
                />
              </button>

              <div className="blog-card__body">
                <div className="blog-card__meta">
                  <span className="blog-card__category">{post.category}</span>
                  <span className="blog-card__time">
                    <Clock size={13} aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h3 className="blog-card__title">{post.title}</h3>
                <p className="blog-card__excerpt">{post.excerpt}</p>

                <div className="blog-card__footer">
                  <button
                    type="button"
                    className="primary-btn blog-card__btn"
                    onClick={() => setSelectedPost(post)}
                  >
                    <span>Read Story &amp; View Poster</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedPost && (
        <div
          className="blog-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="card blog-modal__dialog fadeIn"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="blog-modal__close"
              onClick={() => setSelectedPost(null)}
              aria-label="Close article modal"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="blog-modal__grid">
              <div className="blog-modal__media">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="blog-modal__image"
                />
              </div>

              <div className="blog-modal__content">
                <div className="blog-card__meta">
                  <span className="blog-card__category">
                    {selectedPost.category}
                  </span>
                  <span className="blog-card__time">
                    <Clock size={13} aria-hidden="true" />
                    <span>{selectedPost.readTime}</span>
                  </span>
                </div>

                <h3 id="blog-modal-title" className="blog-modal__title">
                  {selectedPost.title}
                </h3>

                <p className="blog-modal__body">{selectedPost.body}</p>

                <h4 className="blog-modal__highlights-heading">
                  Key Takeaways
                </h4>
                <ul className="blog-modal__highlights">
                  {selectedPost.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="blog-modal__actions">
                  <Link
                    to="/contact?intent=consultation"
                    className="primary-btn"
                    onClick={() => setSelectedPost(null)}
                  >
                    <span>Get Free Consultation</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => setSelectedPost(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default BlogSection;
