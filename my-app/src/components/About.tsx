import { useRef } from 'react';
import { profile } from '../data/portfolioData';
import { useSectionReveal } from '../hooks/useSectionReveal';

export const About = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef, '.about-bento-tile');

  return (
    <section id="about" ref={sectionRef} className="section-block">
      <div className="section-heading">
        <p className="eyebrow">About Me</p>
        <h2>Mechanical Engineering Graduate • Learning MERN Stack</h2>
      </div>
      <div className="about-grid glass-card" style={{ padding: 24 }}>
        <div className="about-bento-tile">
          <p className="about-tile-label">
            <span className="about-tile-dot" aria-hidden="true" />
            <span>Background</span>
          </p>
          <p style={{ color: '#F5F1E8', lineHeight: 1.72, marginBottom: 12 }}>{profile.summary}</p>
          <p className="about-copy" style={{ color: '#A8A29E' }}>
            I am passionate about crafting modern interfaces, building dependable APIs, and turning ideas into practical web products.
          </p>
        </div>
        <div className="about-points">
          <div className="about-bento-tile">
            <p className="about-tile-label">
              <span className="about-tile-dot" aria-hidden="true" />
              <span>Direction</span>
            </p>
            <h3>Career Goal</h3>
            <p style={{ color: '#A8A29E', lineHeight: 1.68 }}>
              Become a strong full-stack developer building impactful and scalable web applications.
            </p>
          </div>
          <div className="about-bento-tile">
            <p className="about-tile-label">
              <span className="about-tile-dot" aria-hidden="true" />
              <span>Craft</span>
            </p>
            <h3>Focus</h3>
            <p style={{ color: '#A8A29E', lineHeight: 1.68 }}>
              Clean UI, responsive design, smooth animations, and dependable backend architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
