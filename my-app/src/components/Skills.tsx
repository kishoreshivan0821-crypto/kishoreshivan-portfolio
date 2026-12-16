import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { skills } from '../data/portfolioData';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { WebGLErrorBoundary } from './hero/WebGLErrorBoundary';
import { detectWebGLSupport } from './hero/webglSupport';
import './Skills.css';

const SkillsOrbitalCanvas = lazy(() => import('./skills/SkillsOrbitalCanvas'));

const SKILL_NOTES: Record<string, string> = {
  HTML: 'Semantic markup and accessible document structure for modern web interfaces.',
  CSS: 'Responsive layouts, frosted-glass surfaces, typography hierarchy, and motion.',
  JavaScript: 'Interactive client-side logic, DOM integration, and REST API consumption.',
  React: 'Component-driven UI architecture powering interactive single-page experiences.',
  'Node.js': 'JavaScript runtime environment for scalable API services and tooling.',
  'Express.js': 'REST routing, middleware validation, and backend API request handling.',
  MongoDB: 'Document-oriented NoSQL data modeling for portfolio and contact records.',
  'MongoDB Atlas': 'Cloud-hosted MongoDB database deployment and connection management.',
  Git: 'Branching, diffs, and clean commit history for version-controlled workflows.',
  GitHub: 'Remote repository hosting, collaboration, and portfolio source control.',
  'VS Code': 'Primary development IDE for TypeScript, React, and Node.js workflows.',
  Postman: 'API endpoint testing and request/response inspection during development.',
};

const SkillsMobileFallback = () => (
  <div className="skills-fallback-orb">
    <div className="skills-fallback-core">SKILLS</div>
    <p className="card-meta">
      Select any verified technology capsule below to inspect its role in the MERN stack.
    </p>
  </div>
);

export const Skills = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [webglReady, setWebglReady] = useState(() => detectWebGLSupport());
  const [canvasWasMounted, setCanvasWasMounted] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string>(skills[0].items[0]);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useSectionReveal(sectionRef, '.skills-reveal-item');

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 640);
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    window.addEventListener('resize', onResize);
    motionQuery.addEventListener('change', onMotion);
    return () => {
      window.removeEventListener('resize', onResize);
      motionQuery.removeEventListener('change', onMotion);
    };
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const activeSkill = hoveredSkill ?? selectedSkill;
  const activeCategory =
    skills.find((group) => group.items.includes(activeSkill))?.title ?? 'Verified Stack';

  return (
    <section id="skills" ref={sectionRef} className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>Technologies I’m building with</h2>
      </div>

      <div className="skills-universe-layout">
        <div className="skills-orbital-stage skills-reveal-item">
          {canvasWasMounted || (!isMobile && webglReady) ? (
            <WebGLErrorBoundary fallback={<SkillsMobileFallback />}>
              <Suspense fallback={<SkillsMobileFallback />}>
                <SkillsOrbitalCanvas
                  inView={inView}
                  isMobile={isMobile || !webglReady}
                  reducedMotion={reducedMotion}
                  selectedSkill={selectedSkill}
                  hoveredSkill={hoveredSkill}
                  onHoverSkill={setHoveredSkill}
                  onSelectSkill={setSelectedSkill}
                  onCanvasReady={() => setCanvasWasMounted(true)}
                  onWebGLFailure={() => setWebglReady(false)}
                />
              </Suspense>
            </WebGLErrorBoundary>
          ) : null}
          {isMobile || !webglReady ? <SkillsMobileFallback /> : null}
          {!isMobile && webglReady ? (
            <span className="skills-stage-hint">Hover or click any orbiting skill capsule</span>
          ) : null}
        </div>

        <div className="glass-card skills-inspector-panel skills-reveal-item">
          <div className="skills-detail-box" aria-live="polite">
            <span className="skills-detail-cat">{activeCategory}</span>
            <h3>{activeSkill}</h3>
            <p>{SKILL_NOTES[activeSkill] ?? 'Verified core technology used in this portfolio stack.'}</p>
          </div>

          <div className="skills-group-list">
            {skills.map((group) => (
              <div key={group.title} className="skills-group-row">
                <h4>{group.title}</h4>
                <div className="skills-pill-cluster">
                  {group.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="skills-interactive-pill"
                      data-active={activeSkill === item ? 'true' : 'false'}
                      data-dimmed={hoveredSkill && hoveredSkill !== item ? 'true' : 'false'}
                      onMouseEnter={() => setHoveredSkill(item)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      onFocus={() => setSelectedSkill(item)}
                      onClick={() => setSelectedSkill(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
