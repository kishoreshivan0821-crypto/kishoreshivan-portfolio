import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowUpRight, BriefcaseBusiness, Code2, GraduationCap, Heart, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_BACKGROUND_IMAGE } from '../config/heroSceneAssets';
import { profile } from '../data/portfolioData';
import { HeroFallback } from './hero/HeroFallback';
import { WebGLErrorBoundary } from './hero/WebGLErrorBoundary';
import { detectWebGLSupport } from './hero/webglSupport';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const HeroOfficeCanvas = lazy(() => import('./hero/HeroOfficeCanvas'));

const CORE_STACK = ['React', 'Node.js', 'Express.js', 'MongoDB'] as const;
const HERO_STATS = [
  { value: '3+', label: 'Projects', Icon: BriefcaseBusiness },
  { value: 'B.E.', label: 'Mechanical Engineering', Icon: GraduationCap },
  { value: '5+', label: 'Technologies', Icon: Code2 },
  { value: '100%', label: 'Dedication', Icon: Heart },
] as const;

export const Hero = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef(0);

  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [webglReady, setWebglReady] = useState(() => detectWebGLSupport());

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    window.addEventListener('resize', handleResize);
    motionQuery.addEventListener('change', handleMotionChange);
    return () => {
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    const stage = stageRef.current;
    if (!section || !copy || !stage || reducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const words = copy.querySelectorAll('.studio-hero-word');
      const revealSlide = copy.querySelectorAll('.hero-reveal-ltr');
      const revealUp = copy.querySelectorAll('.hero-reveal-up');
      const ctas = copy.querySelectorAll('.hero-cta-seq');
      const stats = section.querySelectorAll('.hero-stat-item');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(revealSlide, {
        x: -34,
        opacity: 0,
        duration: 0.62,
        stagger: 0.09,
        clearProps: 'transform,opacity',
      })
        .from(
          words,
          {
            x: -24,
            y: 12,
            opacity: 0,
            duration: 0.64,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          revealUp,
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.36'
        )
        .from(
          ctas,
          {
            x: -18,
            opacity: 0,
            duration: 0.52,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.32'
        )
        .from(
          stats,
          {
            y: 14,
            opacity: 0,
            duration: 0.48,
            stagger: 0.07,
            clearProps: 'transform,opacity',
          },
          '-=0.2'
        );

      gsap.from(stage, {
        x: 32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const nameWords = profile.name.split(' ');
  const backgroundStyle = {
    '--hero-background-image': HERO_BACKGROUND_IMAGE ? `url("${HERO_BACKGROUND_IMAGE}")` : 'none',
  } as CSSProperties;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="studio-hero"
      aria-labelledby="hero-heading"
      style={backgroundStyle}
    >
      <div className="studio-hero-background" aria-hidden="true" />
      <div className="studio-hero-grid-lines" aria-hidden="true" />

      <div className="studio-hero-split">
        <div ref={copyRef} className="studio-hero-copy">
          <p className="studio-hero-badge hero-reveal-ltr">
            <span className="studio-badge-dot" aria-hidden="true" />
            <span>Full Stack Developer</span>
          </p>

          <h1 id="hero-heading" className="studio-hero-title" aria-label={profile.name}>
            {nameWords.map((word) => (
              <span key={word} className="studio-hero-word" aria-hidden="true">
                {word}
              </span>
            ))}
          </h1>

          <p className="studio-hero-mantra hero-reveal-ltr">Build. Innovate. Inspire.</p>

          <div className="studio-hero-role-wrap hero-reveal-ltr">
            <span className="studio-role-accent" aria-hidden="true" />
            <h2 className="studio-hero-role">{profile.title}</h2>
          </div>

          <p className="studio-hero-location hero-reveal-up">
            <MapPin size={14} aria-hidden="true" />
            {profile.location}
          </p>

          <p className="studio-hero-summary hero-reveal-up">{profile.summary}</p>

          <div className="studio-hero-stack hero-reveal-up" aria-label="Core technologies">
            {CORE_STACK.map((item) => (
              <span key={item} className="studio-stack-pill">
                {item}
              </span>
            ))}
          </div>

          <div className="studio-hero-actions">
            <a className="studio-btn studio-btn-primary hero-cta-seq" href="#projects">
              <span>Explore Projects</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="studio-btn studio-btn-secondary hero-cta-seq" href="#contact">
              <Mail size={16} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="studio-social-row hero-reveal-up" aria-label="Social links">
            <a
              className="studio-social-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Kishoreshivan K GitHub profile in a new tab"
            >
              <FaGithub size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              className="studio-social-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Kishoreshivan K LinkedIn profile in a new tab"
            >
              <FaLinkedin size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div ref={stageRef} className="studio-hero-stage">
          {webglReady ? (
            <WebGLErrorBoundary fallback={<HeroFallback />}>
              <Suspense fallback={<HeroFallback />}>
                <HeroOfficeCanvas
                  inView={inView}
                  isMobile={isMobile}
                  reducedMotion={reducedMotion}
                  scrollProgressRef={scrollProgressRef}
                  onWebGLFailure={() => setWebglReady(false)}
                />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <HeroFallback />
          )}

          <div className="studio-stage-caption">
            <span>3D Studio Workspace</span>
            <span className="studio-stage-hint">Click floating spheres for GitHub &amp; LinkedIn</span>
          </div>
        </div>
      </div>

      <ul className="hero-stats-panel" aria-label="Portfolio highlights">
        {HERO_STATS.map(({ value, label, Icon }) => (
          <li key={label} className="hero-stat-item">
            <Icon size={19} aria-hidden="true" />
            <span className="hero-stat-copy">
              <strong>{value}</strong>
              <span>{label}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
