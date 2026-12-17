import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { popularCategories } from '../data/categoriesData';
import '../styles/CategoriesSection.css';

function CategoriesSection() {
  return (
    <section
      className="section section-muted categories"
      aria-labelledby="categories-heading"
    >
      <div className="container">
        <div className="categories__header text-center fadeIn">
          <span className="eyebrow">
            <Layers size={14} aria-hidden="true" />
            <span>Browse Directory</span>
          </span>
          <h2 id="categories-heading" className="section-heading">
            Explore Popular <span className="gradient-text">Categories</span>
          </h2>
          <p className="categories__subtitle">
            Discover trusted businesses and services across different
            categories.
          </p>
        </div>

        <div className="categories__grid">
          {popularCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link
                key={category.id}
                to={`/categories/${category.slug}`}
                state={{ categoryName: category.name }}
                className="card category-card hoverLift"
                aria-label={`${category.name} — ${category.businessCount}`}
              >
                <div className="category-card__top">
                  <span
                    className={`category-card__icon category-card__icon--${category.accent}`}
                    aria-hidden="true"
                  >
                    <IconComponent size={22} />
                  </span>
                </div>

                <h3 className="category-card__title">{category.name}</h3>
                <p className="category-card__desc">{category.description}</p>

                <div className="category-card__footer">
                  <span className="category-card__count">
                    {category.businessCount}
                  </span>
                  <span className="category-card__arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;
