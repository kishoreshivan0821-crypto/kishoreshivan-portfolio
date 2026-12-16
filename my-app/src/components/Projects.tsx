import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import { ArrowUpRight, RotateCcw, RotateCw } from 'lucide-react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { projects, type Project } from '../data/portfolioData';
import { useSectionReveal } from '../hooks/useSectionReveal';
import './Projects.css';

const isValidProjectUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url.trim());
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      parsed.hostname.toLowerCase() !== 'example.com' &&
      !(parsed.hostname.toLowerCase() === 'github.com' && parsed.pathname === '/')
    );
  } catch {
    return false;
  }
};

interface ProjectCardProps {
  project: Project;
  index: number;
  focusState: 'idle' | 'active' | 'receded';
  placement: CSSProperties;
  onPointerEnter: () => void;
  onPointerMove: (event: PointerEvent<HTMLElement>) => void;
}

const ProjectCard = ({
  project,
  index,
  focusState,
  placement,
  onPointerEnter,
  onPointerMove,
}: ProjectCardProps) => {
  const [flipped, setFlipped] = useState(false);
  const frontRef = useRef<HTMLElement | null>(null);
  const returnButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFlip = useRef(false);
  const hasGithub = isValidProjectUrl(project.github);
  const hasDemo = isValidProjectUrl(project.demo);
  const imageSlot = project.imageSlot ?? '/images/projects/project-image.png';

  useEffect(() => {
    if (previousFlip.current === flipped) {
      return;
    }

    (flipped ? returnButtonRef.current : frontRef.current)?.focus();
    previousFlip.current = flipped;
  }, [flipped]);

  const toggleFlip = () => setFlipped((current) => !current);
  const handleFrontKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div
      className="spatial-project-perspective"
      data-focus={focusState}
      onPointerEnter={onPointerEnter}
      onFocusCapture={onPointerEnter}
      style={placement}
    >
      <div
        className="mirror-project-float"
        style={{ '--float-delay': `${(index % 3) * -1.4}s` } as CSSProperties}
      >
        <div
          className="spatial-project-card mirror-project-card"
          data-focus={focusState}
          data-flipped={flipped ? 'true' : 'false'}
        >
          <div className="mirror-project-inner">
            <article
              ref={frontRef}
              className="mirror-project-face mirror-project-front"
              role="button"
              tabIndex={flipped ? -1 : 0}
              aria-label={`Show details for ${project.title}`}
              aria-pressed={flipped}
              aria-hidden={flipped}
              onClick={toggleFlip}
              onKeyDown={handleFrontKeyDown}
              onPointerMove={onPointerMove}
            >
              <div className="mirror-project-screen">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} project`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div
                    className="mirror-project-image-placeholder"
                    role="img"
                    aria-label={`${project.title} image slot. Add an image at public${imageSlot}`}
                  >
                    <span>Project image slot</span>
                    <code>public{imageSlot}</code>
                  </div>
                )}
                <span className="mirror-project-reflection" aria-hidden="true" />
              </div>

              <div className="mirror-project-copy">
                {project.date ? <p className="mirror-project-date">{project.date}</p> : null}
                <div className="mirror-project-title-row">
                  <h3>{project.title}</h3>
                  {project.status ? (
                    <span className="mirror-project-status">{project.status}</span>
                  ) : null}
                </div>
                <p>{project.description}</p>
                {project.releasePlan ? (
                  <p className="mirror-project-release-plan">{project.releasePlan}</p>
                ) : null}
                <div className="mirror-project-tech" aria-label="Technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>

              <span className="mirror-project-turn-hint">
                <RotateCw size={15} aria-hidden="true" />
                Turn for project details
              </span>
              {project.status === 'Under Development' ? (
                <span className="mirror-project-progress-line" aria-hidden="true">
                  <span />
                </span>
              ) : null}
            </article>

            <section
              className="mirror-project-face mirror-project-back"
              aria-label={`${project.title} details`}
              aria-hidden={!flipped}
            >
              <div className="mirror-project-back-header">
                <span className="mirror-project-back-label">Project Details</span>
                {project.status ? (
                  <span className="mirror-project-status">{project.status}</span>
                ) : null}
              </div>
              {project.date ? <p className="mirror-project-date">{project.date}</p> : null}
              <h3>{project.title}</h3>
              <p className="mirror-project-description">{project.description}</p>
              {project.releasePlan ? (
                <p className="mirror-project-release-plan">{project.releasePlan}</p>
              ) : null}
              <div className="mirror-project-tech" aria-label="Technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              {hasGithub || hasDemo ? (
                <div className="mirror-project-actions" aria-label="Project links">
                {hasGithub ? (
                  <a href={project.github} target="_blank" rel="noreferrer" tabIndex={flipped ? 0 : -1}>
                    <FaGithub aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : null}
                {hasDemo ? (
                  <a href={project.demo} target="_blank" rel="noreferrer" tabIndex={flipped ? 0 : -1}>
                    <FaExternalLinkAlt aria-hidden="true" />
                    <span>Live Demo</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : null}
                </div>
              ) : null}

              <button
                ref={returnButtonRef}
                type="button"
                className="mirror-project-return"
                tabIndex={flipped ? 0 : -1}
                onClick={toggleFlip}
              >
                <RotateCcw size={15} aria-hidden="true" />
                Return to preview
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Projects = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useSectionReveal(sectionRef, '.spatial-project-card');

  const handleCardMove = (event: PointerEvent<HTMLElement>) => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    const card = event.currentTarget.closest('.spatial-project-perspective');
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    if (card instanceof HTMLElement) {
      card.style.setProperty('--rx', `${(-ny * 4).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(nx * 5).toFixed(2)}deg`);
    }
    event.currentTarget.style.setProperty('--sx', `${((nx + 0.5) * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty('--sy', `${((ny + 0.5) * 100).toFixed(1)}%`);
  };

  const handleStageMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const rect = stage.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty('--scene-rx', `${(-ny * 2.2).toFixed(2)}deg`);
    stage.style.setProperty('--scene-ry', `${(nx * 3.2).toFixed(2)}deg`);
  };

  const handleStageLeave = () => {
    const stage = stageRef.current;
    stage?.style.setProperty('--scene-rx', '0deg');
    stage?.style.setProperty('--scene-ry', '0deg');
    setHoveredIndex(null);
  };

  const spatialOffsets = [
    { x: '-8px', y: '10px', z: '-24px', rx: '-1.5deg', ry: '3deg', rz: '-0.5deg' },
    { x: '0px', y: '-8px', z: '16px', rx: '1deg', ry: '0deg', rz: '0deg' },
    { x: '8px', y: '12px', z: '-38px', rx: '-1.5deg', ry: '-3deg', rz: '0.5deg' },
  ] as const;

  return (
    <section id="projects" ref={sectionRef} className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Selected work and ideas in motion</h2>
      </div>

      <div
        ref={stageRef}
        className="spatial-projects-stage"
        onPointerMove={handleStageMove}
        onPointerLeave={handleStageLeave}
      >
        <div className="spatial-projects-grid">
          {projects.map((project, index) => {
            const focusState =
              hoveredIndex === null
                ? 'idle'
                : hoveredIndex === index
                  ? 'active'
                  : 'receded';

            return (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                focusState={focusState}
                onPointerEnter={() => setHoveredIndex(index)}
                onPointerMove={handleCardMove}
                placement={
                  {
                    '--base-x': spatialOffsets[index % spatialOffsets.length].x,
                    '--base-y': spatialOffsets[index % spatialOffsets.length].y,
                    '--base-z': spatialOffsets[index % spatialOffsets.length].z,
                    '--base-rx': spatialOffsets[index % spatialOffsets.length].rx,
                    '--base-ry': spatialOffsets[index % spatialOffsets.length].ry,
                    '--base-rz': spatialOffsets[index % spatialOffsets.length].rz,
                  } as CSSProperties
                }
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
