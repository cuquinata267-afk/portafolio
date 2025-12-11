// src/components/CertificationCard.jsx
import React from "react";

/**
 * Props:
 *  - title: string
 *  - issuer: string
 *  - date: string
 *  - image: string (ruta relativa o url)
 *  - link: string (url al certificado / badge)
 */
export default function CertificationCard({ title, issuer, date, image, link }) {
  return (
    <article className="cert-card card" aria-label={title}>
      <div className="cert-head">
        {image ? (
          <img src={image} alt={`${title} - ${issuer}`} className="cert-thumb" loading="lazy" />
        ) : (
          <div className="cert-thumb placeholder" aria-hidden="true">📜</div>
        )}
        <div className="cert-meta">
          <h3 className="cert-title">{title}</h3>
          <div className="cert-issuer">{issuer} · <span className="cert-date">{date}</span></div>
        </div>
      </div>

      <div className="cert-actions">
        {link ? (
          <a href={link} className="cert-link" target="_blank" rel="noopener noreferrer">
            Ver certificado
          </a>
        ) : (
          <span className="cert-no-link">Sin enlace</span>
        )}
      </div>
    </article>
  );
}
