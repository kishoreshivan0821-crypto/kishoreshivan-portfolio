import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';
import { profile, socialLinks } from '../data/portfolioData';

export const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-copy glass-card">
        <p className="eyebrow">Premium Portfolio • MERN Focused</p>
        <h1>{profile.name}</h1>
        <h2>{profile.title}</h2>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={profile.resumeUrl} download>
            <FaDownload /> Download Resume
          </a>
          <a className="btn btn-secondary" href="#projects">
            View Projects
          </a>
        </div>
        <div className="social-row">
          {socialLinks.map((link) => (
            <a key={link.label} className="social-pill" href={link.href} target="_blank" rel="noreferrer">
              {link.label === 'GitHub' ? <FaGithub /> : <FaLinkedin />} {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="hero-visual glass-card">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="hero-card">
          <p className="mini-label">Current Direction</p>
          <h3>Building polished full-stack experiences</h3>
          <p>React • Node.js • Express • MongoDB</p>
        </div>
      </div>
    </section>
  );
};
