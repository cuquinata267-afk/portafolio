// src/components/SkillBar.jsx
import React, { useEffect, useRef } from "react";

/**
 * props:
 *  - name: string
 *  - level: number (0-100)
 */
export default function SkillBar({ name, level = 60 }) {
  const fillRef = useRef(null);

  useEffect(() => {
    // animar ancho cuando componente aparece
    const el = fillRef.current;
    if (el) {
      // small timeout so CSS transition runs
      requestAnimationFrame(() => (el.style.width = `${level}%`));
    }
  }, [level]);

  return (
    <div className="skill">
      <div className="skill-head">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{level}%</span>
      </div>
      <div className="skill-bar" aria-hidden="true">
        <div className="skill-fill" ref={fillRef} style={{ width: "0%" }} />
      </div>
    </div>
  );
}
