// src/components/Timeline.jsx
import React from "react";

/**
 * Timeline expects items: [{ year, role, company, points: [..] }, ...]
 */
export default function Timeline({ items = [] }) {
  return (
    <div className="timeline">
      {items.map((it, idx) => (
        <div className="timeline-item fade-in" key={idx}>
          <div className="timeline-left">
            <div className="timeline-year">{it.year || it.range || ""}</div>
          </div>
          <div className="timeline-right card">
            <h3 className="timeline-role">{it.role}</h3>
            <div className="timeline-company">{it.company}</div>
            {it.points && (
              <ul className="timeline-points">
                {it.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
