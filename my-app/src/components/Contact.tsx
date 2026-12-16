import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Mail, Send, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/portfolioData';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { submitContact } from '../services/api';
import { WebGLErrorBoundary } from './hero/WebGLErrorBoundary';
import { detectWebGLSupport } from './hero/webglSupport';
import './Contact.css';

const MercuryOrbCanvas = lazy(() => import('./contact/MercuryOrbCanvas'));

const VERIFIED_EMAIL = 'kishoreshivan0821@gmail.com';

const MercuryOrbFallback = ({ onActivate }: { onActivate: () => void }) => (
  <div className="mercury-orb-view">
    <button
      type="button"
      className="mercury-fallback-orb"
      onClick={onActivate}
      aria-label="Open contact form"
    >
      CONTACT ME
    </button>
  </div>
);

export const Contact = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  const [inView, setInView] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [webglReady, setWebglReady] = useState(() => detectWebGLSupport());

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  useSectionReveal(sectionRef, '.mercury-reveal');

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 640);
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = (event: MediaQueryListEvent) => setReducedMotion(event.matches);

    window.addEventListener('resize', onResize);
    motionQuery.addEventListener('change', onMotion);
    return () => {
      window.removeEventListener('resize', onResize);
      motionQuery.removeEventListener('change', onMotion);
    };
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const openForm = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    setStatus(null);
    setIsOpen(true);
  };

  const closeForm = () => {
    setIsOpen(false);
    setStatus(null);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };

    if (!trimmed.name || !trimmed.email || !trimmed.phone) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and phone.' });
      return;
    }

    if (trimmed.message.length < 5) {
      setStatus({ type: 'error', text: 'Message must be at least 5 characters long.' });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const response = await submitContact(trimmed);
      setStatus({ type: 'success', text: response.message || 'Message sent successfully.' });
      setForm({ name: '', email: '', phone: '', message: '' });

      resetTimerRef.current = window.setTimeout(() => {
        setIsOpen(false);
        setStatus(null);
        resetTimerRef.current = null;
      }, 2000);
    } catch (error) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Failed to send message. Please try again.';
      setStatus({ type: 'error', text: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Let’s build something meaningful</h2>
      </div>

      <div className="mercury-contact-shell">
        <div className="glass-card mercury-info-card mercury-reveal">
          <div>
            <h3>Direct Channels</h3>
            <p>
              Activate the Liquid Mercury orb to send a message directly through the portfolio API,
              or reach out through verified channels below.
            </p>
          </div>

          <div className="mercury-direct-links">
            <a
              className="mercury-direct-link"
              href={`mailto:${VERIFIED_EMAIL}`}
              aria-label={`Email ${profile.name} at ${VERIFIED_EMAIL}`}
            >
              <Mail size={16} aria-hidden="true" />
              <span>{VERIFIED_EMAIL}</span>
            </a>
            <a
              className="mercury-direct-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Kishoreshivan K GitHub profile"
            >
              <FaGithub size={16} aria-hidden="true" />
              <span>GitHub Profile</span>
            </a>
            <a
              className="mercury-direct-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Kishoreshivan K LinkedIn profile"
            >
              <FaLinkedin size={16} aria-hidden="true" />
              <span>LinkedIn Profile</span>
            </a>
          </div>
        </div>

        <div className="mercury-morph-stage mercury-reveal">
          {!isOpen ? (
            <div className="mercury-orb-view">
              {webglReady ? (
                <WebGLErrorBoundary fallback={<MercuryOrbFallback onActivate={openForm} />}>
                  <Suspense fallback={<MercuryOrbFallback onActivate={openForm} />}>
                    <MercuryOrbCanvas
                      inView={inView}
                      isOpen={isOpen}
                      isMobile={isMobile}
                      reducedMotion={reducedMotion}
                      onActivate={openForm}
                      onWebGLFailure={() => setWebglReady(false)}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              ) : (
                <MercuryOrbFallback onActivate={openForm} />
              )}

              <button
                type="button"
                className="mercury-orb-a11y-btn"
                onClick={openForm}
              >
                Open Contact Form
              </button>
            </div>
          ) : (
            <form className="contact-form mercury-form-panel" onSubmit={handleSubmit}>
              <div className="mercury-form-header">
                <h3>Send a Message</h3>
                <button
                  type="button"
                  className="mercury-close-btn"
                  onClick={closeForm}
                  aria-label="Return to contact orb"
                >
                  <X size={15} aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>

              <div className="mercury-form-grid">
                <input
                  name="name"
                  aria-label="Name"
                  placeholder="Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <input
                  name="email"
                  type="email"
                  aria-label="Email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                <input
                  name="phone"
                  aria-label="Phone"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <textarea
                name="message"
                aria-label="Message"
                placeholder="Message (at least 5 characters)"
                rows={4}
                minLength={5}
                value={form.message}
                onChange={handleChange}
                required
              />

              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? (
                  'Sending...'
                ) : (
                  <>
                    <Send size={15} aria-hidden="true" /> Send Message
                  </>
                )}
              </button>

              {status ? (
                <p
                  className={
                    status.type === 'error'
                      ? 'status-text status-error'
                      : 'status-text status-success'
                  }
                  role="status"
                  aria-live="polite"
                >
                  {status.text}
                </p>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
