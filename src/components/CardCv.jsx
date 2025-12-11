// src/components/CardCv.jsx
import React from "react";

export default function CardCV({ title, subtitle, description, tags = [] }) {
  return (
    <article className="card-cv card" role="article" aria-label={title}>
      <header>
        <h3>{title}</h3>
        {subtitle && <div className="muted">{subtitle}</div>}
      </header>

      {description && <p className="card-desc">{description}</p>}

      {tags && tags.length > 0 && (
        <div className="tags">
          {tags.map((t, i) => (
            <span key={i} className="tag">
              {t}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}




