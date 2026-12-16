import { useRef, useState } from 'react';
import { experience } from '../data/portfolioData';
import { useSectionReveal } from '../hooks/useSectionReveal';

export const Experience = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  useSectionReveal(sectionRef, '.timeline-3d-item');

  const handleCardMove = (event: React.PointerEvent<HTMLElement>) => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty('--rx', `${(-ny * 5).toFixed(2)}deg`);
    card.style.setProperty('--ry', `${(nx * 6).toFixed(2)}deg`);
  };

  const handleCardLeave = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="experience" ref={sectionRef} className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Experience Timeline</p>
        <h2>Learning journey and hands-on development</h2>
      </div>

      <div className="timeline-3d-track">
        {experience.map((item, idx) => (
          <div
            key={item.role}
            className="timeline-3d-item"
            data-active={activeIndex === idx ? 'true' : 'false'}
          >
            <span className="timeline-3d-node" aria-hidden="true" />
            <article
              className="glass-card timeline-3d-card"
              role="button"
              tabIndex={0}
              aria-pressed={activeIndex === idx}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setActiveIndex(idx);
                }
              }}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
            >
              <div className="timeline-3d-header">
                <span className="timeline-3d-badge">{item.period}</span>
              </div>
              <h3 className="timeline-3d-title">{item.role}</h3>
              {item.company ? (
                <p className="timeline-3d-org">
                  <strong>Organization:</strong> {item.company}
                </p>
              ) : null}
              {item.position ? (
                <p className="timeline-3d-org">
                  <strong>Role:</strong> {item.position}
                </p>
              ) : null}
              <p className="timeline-3d-desc">{item.details}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};
