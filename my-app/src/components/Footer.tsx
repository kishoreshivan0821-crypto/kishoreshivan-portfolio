import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';
import { profile } from '../data/portfolioData';

export const Footer = () => {
  return (
    <footer className="footer glass-card">
      <div>
        <p>© 2026 Kishoreshivan K. All rights reserved.</p>
      </div>
      <div className="footer-socials">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="Visit Kishoreshivan K on GitHub"
        >
          <FaGithub aria-hidden="true" />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="Visit Kishoreshivan K on LinkedIn"
        >
          <FaLinkedin aria-hidden="true" />
        </a>
        <a href="#home" className="back-top" aria-label="Back to top">
          <FaArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};
