import { projects } from '../data/portfolioData';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export const Projects = () => {
  return (
    <section id="projects" className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Selected work and ideas in motion</h2>
      </div>
      <div className="cards-grid">
        {projects.map((project) => (
          <article key={project.title} className="glass-card project-card">
            <img src={project.image} alt={project.title} />
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="hero-actions">
                <a className="btn btn-secondary" href={project.github} target="_blank" rel="noreferrer">
                  <FaGithub /> GitHub
                </a>
                <a className="btn btn-primary" href={project.demo} target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
