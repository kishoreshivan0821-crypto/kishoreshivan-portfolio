import { FaMoon, FaSun, FaArrowUp } from 'react-icons/fa';
import { profile } from '../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Navbar = ({ theme, toggleTheme }: NavbarProps) => {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="navbar glass-card">
      <a href="#home" className="brand">
        <span className="brand-mark">KK</span>
        <span>{profile.name}</span>
      </a>
      <nav className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="nav-actions">
        <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>
        <button className="icon-button" onClick={handleBackToTop} aria-label="Back to top">
          <FaArrowUp />
        </button>
      </div>
    </header>
  );
};
