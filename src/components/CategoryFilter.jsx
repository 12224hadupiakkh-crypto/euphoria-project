import { Link } from "react-router-dom";
import { categories } from "../data/products";
import { useState, useEffect } from "react";

export default function CategoryFilter({ current }) {
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [closedSlug, setClosedSlug] = useState(null);

  useEffect(() => {
    setClosedSlug(null);
  }, [current]);

  return (
    <nav className="filter" aria-label="Categories">
      {categories.map(({ slug, label, img }) => {
        const active = (current === slug) && closedSlug !== slug;
        const isHovered = hoveredSlug === slug;

        return (
          <div 
            key={slug} 
            className={`filter-item ${active ? "active" : ""} ${isHovered ? "is-hovered" : ""}`}
            onMouseEnter={() => setHoveredSlug(slug)}
            onMouseLeave={() => setHoveredSlug(null)}
          >
            <div className="filter-thumb">
              <Link className="filter-circle" to={`/catalog/${slug}`} aria-label={label}>
                <img src={img} alt="" />
              </Link>
              <Link 
                className="filter-x" 
                to="/catalog/all" 
                onClick={() => {
                  setHoveredSlug(null);
                  setClosedSlug(slug);
                }}
              >
                ×
              </Link>
            </div>
            <Link className="filter-label" to={`/catalog/${slug}`}>
              {label}
            </Link>
          </div>
        );
      })}
    </nav>
  );
}