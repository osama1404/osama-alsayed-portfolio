import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Navbar.css';

interface NavbarProps {
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Simulator', href: '#simulator' },
  { label: 'Process', href: '#process' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="nav-header">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" aria-label={`${PROFILE.fullName} — Home`}>
          <span className="nav-monogram" aria-hidden="true">
            {PROFILE.monogram}
          </span>
          <span className="nav-brand-stack">
            <span className="nav-handle">{PROFILE.brandHandle}</span>
            <span className="nav-sub">{PROFILE.fullName}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="cmd-trigger-btn"
            onClick={onOpenCommand}
            aria-label="Open quick jump command palette"
            title="Quick Jump (⌘K / Ctrl+K)"
          >
            <Command size={14} aria-hidden="true" />
            <span className="cmd-trigger-label">Quick Jump</span>
            <kbd className="cmd-kbd">⌘K</kbd>
          </button>

          <a href="#contact" className="btn btn-primary nav-cta">
            Get in Touch
          </a>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-drawer"
            className="nav-mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="container nav-mobile-inner">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                className="nav-mobile-cmd"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
              >
                <Command size={15} />
                <span>Open Quick Jump (⌘K)</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
