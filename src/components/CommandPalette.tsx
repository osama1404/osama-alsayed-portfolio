import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FolderGit2,
  Layers,
  Phone,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { CASE_STUDIES, CONTACT_LINKS, type CaseStudy } from '../data/portfolioData';
import './CommandPalette.css';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: CaseStudy) => void;
  onCopyEmail: () => void;
  onCopyPhone: () => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: 'nav' | 'case' | 'copy' | 'phone' | 'link';
  run: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
  onCopyPhone,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = useMemo<CommandAction[]>(() => {
    const jumpTo = (id: string) => {
      onClose();
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };

    const servio = CASE_STUDIES.find((c) => c.id === 'servio');
    const askMeu = CASE_STUDIES.find((c) => c.id === 'ask-meu');

    const list: CommandAction[] = [
      {
        id: 'jump-cases',
        group: 'Navigate',
        label: 'Featured Case Studies & GitHub Projects',
        hint: '#case-studies',
        icon: 'nav',
        run: () => jumpTo('case-studies'),
      },
      {
        id: 'jump-sim',
        group: 'Navigate',
        label: 'Open System Workflow Simulator',
        hint: '#simulator',
        icon: 'nav',
        run: () => jumpTo('simulator'),
      },
      {
        id: 'jump-process',
        group: 'Navigate',
        label: 'How I Work (3 Steps)',
        hint: '#process',
        icon: 'nav',
        run: () => jumpTo('process'),
      },
      {
        id: 'jump-skills',
        group: 'Navigate',
        label: 'Skills & Stack Matrix',
        hint: '#skills',
        icon: 'nav',
        run: () => jumpTo('skills'),
      },
      {
        id: 'jump-contact',
        group: 'Navigate',
        label: 'UAE Base & Direct Contact',
        hint: '#contact',
        icon: 'nav',
        run: () => jumpTo('contact'),
      },
    ];

    if (servio) {
      list.push({
        id: 'inspect-servio',
        group: 'Architecture Inspector',
        label: 'Inspect Servio — Vehicle Tracking & Telematics',
        hint: 'CASE-01',
        icon: 'case',
        run: () => {
          onClose();
          onSelectProject(servio);
        },
      });
    }

    if (askMeu) {
      list.push({
        id: 'inspect-askmeu',
        group: 'Architecture Inspector',
        label: 'Inspect Ask MEU — Academic Assistant',
        hint: 'CASE-02',
        icon: 'case',
        run: () => {
          onClose();
          onSelectProject(askMeu);
        },
      });
    }

    list.push(
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${CONTACT_LINKS.email})`,
        hint: 'Clipboard',
        icon: 'copy',
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'copy-phone',
        group: 'Quick Actions',
        label: `Copy UAE Phone (${CONTACT_LINKS.phone})`,
        hint: 'Clipboard',
        icon: 'phone',
        run: () => {
          onCopyPhone();
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn (linkedin.com/in/osama-alsayed-517312212)',
        hint: 'External',
        icon: 'link',
        run: () => {
          window.open(CONTACT_LINKS.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-github',
        group: 'Quick Actions',
        label: 'Open GitHub (github.com/osama1404)',
        hint: 'External',
        icon: 'link',
        run: () => {
          window.open(CONTACT_LINKS.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      }
    );

    return list;
  }, [onClose, onCopyEmail, onCopyPhone, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIndex, onClose]);

  const renderIcon = (type: CommandAction['icon']) => {
    if (type === 'case') return <Layers size={15} />;
    if (type === 'copy') return <Copy size={15} />;
    if (type === 'phone') return <Phone size={15} />;
    if (type === 'link') return <ExternalLink size={15} />;
    return <Terminal size={15} />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="cmd-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Quick Jump Command Palette"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          >
            <div className="cmd-input-row">
              <Search size={17} className="cmd-search-icon" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                className="cmd-input"
                placeholder="Jump to section, inspect Servio / Ask MEU, copy email or phone..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className="cmd-close-btn"
                onClick={onClose}
                aria-label="Close command palette"
              >
                <X size={16} />
              </button>
            </div>

            <div className="cmd-results">
              {filtered.length === 0 ? (
                <div className="cmd-empty">
                  <FolderGit2 size={18} />
                  <span>No matching actions for &ldquo;{query}&rdquo;</span>
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cmd-item ${idx === activeIndex ? 'cmd-item-active' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.run}
                  >
                    <span className="cmd-item-left">
                      <span className="cmd-item-icon">{renderIcon(item.icon)}</span>
                      <span className="cmd-item-text">
                        <span className="cmd-item-label">{item.label}</span>
                        <span className="cmd-item-group">{item.group}</span>
                      </span>
                    </span>
                    <span className="cmd-item-right">
                      <span className="cmd-item-hint">{item.hint}</span>
                      <ArrowRight size={14} />
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="cmd-footer">
              <span>↑↓ Navigate</span>
              <span>↵ Execute</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
