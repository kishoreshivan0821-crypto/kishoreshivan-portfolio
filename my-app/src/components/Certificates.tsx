import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  NOVI_TECH_FULL_STACK_URL,
  NOVI_TECH_UI_UX_URL,
  YOUTUBE_CHANNEL_URL,
} from '../config/certificateLinks';
import { useSectionReveal } from '../hooks/useSectionReveal';
import './Certificates.css';

interface Milestone {
  date: string;
  title: string;
  description: string;
  websiteUrl?: string;
}

const milestones: Milestone[] = [
  {
    date: 'June 18, 2026 – September 18, 2026',
    title: 'MERN Stack Development & Internship',
    description:
      'Developed my Full Stack Development skills through practical learning in React, JavaScript, Node.js, Express.js, and MongoDB. Gained hands-on development and internship experience during this learning journey.',
  },
  {
    date: 'September – November 2026',
    title: 'Everora — Application Development',
    description:
      'Designed and developed Everora, my first major application project, gaining practical experience in building and implementing a real-world application.',
  },
  {
    date: 'Lifetime Achievement',
    title: 'My YouTube Channel',
    description:
      'Started my YouTube journey as a platform to share content, creativity, and my learning experiences.',
  },
];

interface CertificateCard {
  title: string;
  provider: string;
  description: string;
  url: string;
}

const certificateCards: CertificateCard[] = [
  {
    title: 'Full Stack Developer Training',
    provider: 'Novi Tech',
    description:
      'Learned full-stack development using React, JavaScript, Node.js, Express.js, and MongoDB. Developed practical skills in frontend, backend, database integration, and application development.',
    url: NOVI_TECH_FULL_STACK_URL,
  },
  {
    title: 'UI/UX Design Training',
    provider: 'Novi Tech',
    description:
      'Learned user-centered design principles, wireframing, interface design, and user experience fundamentals to create intuitive and engaging digital experiences.',
    url: NOVI_TECH_UI_UX_URL,
  },
];

const openUrlInNewTab = (url: string) => {
  const targetUrl = url.trim();
  if (targetUrl) {
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  }
};

export const Certificates = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef, '.achievement-card, .training-certificate-card');

  return (
    <section id="certificates" ref={sectionRef} className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Learning Milestones &amp; Achievements</p>
        <h2>Learning journey and achievements</h2>
      </div>

      <div className="achievement-timeline" aria-label="Three learning milestones">
        {milestones.map((milestone, index) => (
          <article className="achievement-card" key={milestone.title}>
            <span className="achievement-node" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="achievement-card-inner">
              <span className="achievement-date">{milestone.date}</span>
              <h3>{milestone.title}</h3>
              <p>{milestone.description}</p>
              {milestone.websiteUrl ? (
                <a
                  className="achievement-link"
                  href={milestone.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Everora <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : null}
              {milestone.title === 'My YouTube Channel' ? (
                <button
                  className="achievement-youtube-button"
                  type="button"
                  onClick={() => openUrlInNewTab(YOUTUBE_CHANNEL_URL)}
                >
                  <span>Visit My YouTube Channel</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <div className="certificate-section-heading">
        <p className="eyebrow">Certificates</p>
        <h2>Professional training</h2>
      </div>

      <div className="training-certificate-grid" aria-label="Two Novi Tech certificates">
        {certificateCards.map((certificate) => (
          <article className="training-certificate-card" key={certificate.title}>
            <div className="training-certificate-copy">
              <span className="training-certificate-provider">{certificate.provider}</span>
              <h3>{certificate.title}</h3>
              <p>{certificate.description}</p>
            </div>
            <button
              className="training-certificate-link"
              type="button"
              aria-label={`Open ${certificate.title} certificate from ${certificate.provider}`}
              onClick={() => openUrlInNewTab(certificate.url)}
            >
              {certificate.provider} <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};
