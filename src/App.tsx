import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Check } from 'lucide-react';
import { CONTACT_LINKS, type CaseStudy } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CaseStudies from './components/CaseStudies';
import CaseStudyInspector from './components/CaseStudyInspector';
import WorkflowSimulator from './components/WorkflowSimulator';
import ProcessSection from './components/ProcessSection';
import SkillsMatrix from './components/SkillsMatrix';
import ContactFooter from './components/ContactFooter';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard?.writeText(CONTACT_LINKS.email);
    } catch {
      // Fallback visual confirmation
    }
    setEmailCopied(true);
    setToastMessage(`Copied ${CONTACT_LINKS.email}`);
    window.setTimeout(() => {
      setEmailCopied(false);
      setToastMessage((prev) => (prev === `Copied ${CONTACT_LINKS.email}` ? null : prev));
    }, 2400);
  }, []);

  const handleCopyPhone = useCallback(async () => {
    try {
      await navigator.clipboard?.writeText(CONTACT_LINKS.phone);
    } catch {
      // Fallback visual confirmation
    }
    setPhoneCopied(true);
    setToastMessage(`Copied ${CONTACT_LINKS.phone}`);
    window.setTimeout(() => {
      setPhoneCopied(false);
      setToastMessage((prev) => (prev === `Copied ${CONTACT_LINKS.phone}` ? null : prev));
    }, 2400);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <div className="ambient-mesh" aria-hidden="true" />
        <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />

        <Navbar onOpenCommand={() => setCommandOpen(true)} />

        <main>
          <Hero onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
          <CaseStudies onSelectProject={setSelectedProject} />
          <WorkflowSimulator />
          <ProcessSection />
          <SkillsMatrix />
        </main>

        <ContactFooter
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onCopyPhone={handleCopyPhone}
          phoneCopied={phoneCopied}
        />

        <CaseStudyInspector
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectProject={setSelectedProject}
          onCopyEmail={handleCopyEmail}
          onCopyPhone={handleCopyPhone}
        />

        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              style={{
                position: 'fixed',
                bottom: '1.5rem',
                right: '1.5rem',
                zIndex: 95,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.72rem 1.05rem',
                borderRadius: '10px',
                backgroundColor: '#0F172A',
                border: '1px solid rgba(52, 211, 153, 0.45)',
                color: '#34D399',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                fontWeight: 600,
                boxShadow: '0 18px 40px -10px rgba(0, 0, 0, 0.75)',
              }}
            >
              <Check size={15} aria-hidden="true" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
