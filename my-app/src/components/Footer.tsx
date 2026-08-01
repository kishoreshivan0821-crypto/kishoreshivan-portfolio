import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="footer glass-card">
      <div>
        <p>© 2026 Kishoreshivan K. All rights reserved.</p>
      </div>
      <div className="footer-socials">
        <a href="https://github.com/" target="_blank" rel="noreferrer"><FaGithub /></a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
        <a href="#home" className="back-top"><FaArrowUp /></a>
      </div>
    </footer>
  );
};
