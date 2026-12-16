import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HERO_AVATAR_CONFIG } from '../../config/avatarAsset';
import { profile } from '../../data/portfolioData';

export const HeroFallback = () => {
  return (
    <div className="hero-fallback-stage" aria-label="Developer studio preview">
      <div className="hero-fallback-halo hero-fallback-halo-blue" aria-hidden="true" />
      <div className="hero-fallback-halo hero-fallback-halo-emerald" aria-hidden="true" />

      <div className="hero-fallback-card">
        <img
          src={HERO_AVATAR_CONFIG.fallbackSrc}
          alt={HERO_AVATAR_CONFIG.alt}
          width={900}
          height={1200}
          decoding="async"
          className="hero-fallback-img"
        />
        <div className="hero-fallback-footer">
          <span className="hero-fallback-badge">MERN Architecture</span>
          <div className="hero-fallback-spheres">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="hero-fallback-sphere hero-fallback-sphere-blue"
              aria-label="Open Kishoreshivan K GitHub profile"
            >
              <FaGithub size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero-fallback-sphere hero-fallback-sphere-emerald"
              aria-label="Open Kishoreshivan K LinkedIn profile"
            >
              <FaLinkedin size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
