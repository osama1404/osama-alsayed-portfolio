import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Database,
  GitBranch,
  Github,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { CONTACT_LINKS, KINETIC_ROLES, PROFILE } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import './Hero.css';

interface HeroProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export default function Hero({ onCopyEmail, emailCopied }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return undefined;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % KINETIC_ROLES.length);
    }, 3400);

    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const activeRole = KINETIC_ROLES[roleIndex];

  return (
    <section id="top" className="hero-section">
      <div className="hero-grid-overlay" aria-hidden="true" />
      <div className="container hero-grid">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-badge-row">
            <span className="hero-status-badge">
              <span className="pulse-dot" aria-hidden="true" />
              <MapPin size={13} aria-hidden="true" />
              <span>{PROFILE.residencyStatus}</span>
            </span>
          </div>

          <h1 className="hero-title">{PROFILE.fullName}</h1>
          <p className="hero-subtitle">{PROFILE.headline}</p>

          {/* Kinetic Focus / Role Switcher */}
          <div className="kinetic-box">
            <div className="kinetic-label-row">
              <span className="kinetic-prefix">FOCUS //</span>
              <div className="kinetic-viewport">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeRole.id}
                    className="kinetic-role-text"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    {activeRole.label}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeRole.id}
                className="kinetic-caption"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                {activeRole.caption}
              </motion.p>
            </AnimatePresence>

            <div className="kinetic-pills" role="tablist" aria-label="Switch core engineering focus">
              {KINETIC_ROLES.map((role, idx) => (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === roleIndex}
                  className={`kinetic-pill ${idx === roleIndex ? 'kinetic-pill-active' : ''}`}
                  onClick={() => {
                    setAutoCycle(false);
                    setRoleIndex(idx);
                  }}
                >
                  {idx === roleIndex && (
                    <motion.span
                      layoutId="hero-role-pill"
                      className="kinetic-pill-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="kinetic-pill-label">{role.label}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="hero-description">{PROFILE.valueProposition}</p>

          <div className="hero-cta-row">
            <a href="#case-studies" className="btn btn-primary">
              <span>Explore Projects &amp; GitHub</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Get in Touch</span>
            </a>
            <a
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onCopyEmail}
              aria-label={`Copy email ${CONTACT_LINKS.email}`}
            >
              {emailCopied ? <Check size={15} /> : <Copy size={15} />}
              <span>{emailCopied ? 'Email Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard className="hero-spec-card" glowColor="rgba(129, 140, 248, 0.18)">
            <div className="spec-card-inner">
              <div className="spec-top-bar">
                <span className="spec-file-tab">osama_alsayed.spec.json</span>
                <span className="spec-live-tag">UAE READY</span>
              </div>

              <div className="spec-rows">
                <div className="spec-item">
                  <span className="spec-icon">
                    <GraduationCap size={16} />
                  </span>
                  <div>
                    <span className="spec-k">Education</span>
                    <strong className="spec-v">{PROFILE.education.degree}</strong>
                    <span className="spec-meta">{PROFILE.education.university}</span>
                  </div>
                </div>

                <div className="spec-item">
                  <span className="spec-icon spec-icon-emerald">
                    <MapPin size={16} />
                  </span>
                  <div>
                    <span className="spec-k">Location &amp; Residency</span>
                    <strong className="spec-v">
                      {PROFILE.location.country} · {PROFILE.location.residency}
                    </strong>
                    <span className="spec-meta">{PROFILE.location.availability}</span>
                  </div>
                </div>

                <div className="spec-item">
                  <span className="spec-icon spec-icon-indigo">
                    <Workflow size={16} />
                  </span>
                  <div>
                    <span className="spec-k">Target Roles</span>
                    <div className="spec-role-tags">
                      {PROFILE.targetRoles.map((role) => (
                        <span key={role} className="spec-role-tag">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="spec-pipeline" aria-hidden="true">
                <div className="pipe-node">
                  <GitBranch size={13} />
                  <span>Requirements</span>
                </div>
                <span className="pipe-line" />
                <div className="pipe-node">
                  <Database size={13} />
                  <span>Schema &amp; Flow</span>
                </div>
                <span className="pipe-line" />
                <div className="pipe-node pipe-node-ok">
                  <ShieldCheck size={13} />
                  <span>QA Deliver</span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.aside>
      </div>
    </section>
  );
}
