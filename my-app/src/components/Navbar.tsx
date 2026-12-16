import { useEffect, useState } from 'react';
import { ArrowUp, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/portfolioData';
import './Navbar.css';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Navbar = ({ theme, toggleTheme }: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sectionIds = ['home', 'about', 'skills', 'projects', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="studio-navbar">
      <a href="#home" className="studio-brand" onClick={closeMenu}>
        <span className="studio-brand-mark" aria-hidden="true">
          KK
        </span>
        <span className="studio-brand-name">{profile.name}</span>
      </a>

      <nav
        id="primary-navigation"
        className="studio-nav-links"
        data-open={menuOpen ? 'true' : 'false'}
        aria-label="Primary navigation"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-active={isActive ? 'true' : 'false'}
              aria-current={isActive ? 'page' : undefined}
              onClick={closeMenu}
            >
              {isActive ? <span className="studio-nav-active-dot" aria-hidden="true" /> : null}
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="studio-nav-actions">
        <button
          type="button"
          className="studio-icon-btn"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to obsidian contrast' : 'Switch to elevated obsidian'}
        >
          {theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
        </button>
        <button
          type="button"
          className="studio-icon-btn"
          onClick={handleBackToTop}
          aria-label="Back to top"
        >
          <ArrowUp size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="studio-icon-btn studio-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
};
