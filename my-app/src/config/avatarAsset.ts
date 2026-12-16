import avatarStudio from '../assets/kishore-avatar-studio.jpg';

/**
 * Central Hero Avatar Asset Configuration
 * --------------------------------------
 * To replace with your own uploaded animated avatar later (e.g., .webp, .gif, .png):
 * 1. Place your new file inside `my-app/src/assets/` (or `my-app/public/images/`).
 * 2. Update `src` (and optionally `fallbackSrc`) below.
 */
export const HERO_AVATAR_CONFIG = {
  src: '/images/hero/hero-portrait.png',
  fallbackSrc: avatarStudio,
  alt: '3D studio portrait avatar of Kishoreshivan K',
} as const;
