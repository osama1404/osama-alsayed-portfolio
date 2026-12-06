import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, ImagePlus, X } from 'lucide-react';
import type { CaseStudy, InspectorTabKey } from '../data/portfolioData';
import './CaseStudyInspector.css';

interface CaseStudyInspectorProps {
  project: CaseStudy | null;
  onClose: () => void;
}

const INSPECTOR_TABS: { key: InspectorTabKey; label: string }[] = [
  { key: 'overview', label: 'Overview & Problem' },
  { key: 'logic', label: 'System & Logic Flow' },
  { key: 'data', label: 'Data / Workflow Decisions' },
  { key: 'outcome', label: 'Outcome' },
];

export default function CaseStudyInspector({ project, onClose }: CaseStudyInspectorProps) {
  const [activeTab, setActiveTab] = useState<InspectorTabKey>('overview');
  const [diagramIdx, setDiagramIdx] = useState(0);

  useEffect(() => {
    setActiveTab('overview');
    setDiagramIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  const activeDiagram = project?.diagrams[diagramIdx] ?? project?.diagrams[0];
  const activeContent = project ? project.tabs[activeTab] : null;

  return (
    <AnimatePresence>
      {project && activeContent && (
        <motion.div
          className="inspector-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="inspector-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="inspector-title"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <div className="inspector-header">
              <div>
                <div className="inspector-eyebrow-row">
                  <span className="inspector-code">{project.indexLabel}</span>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inspector-cat"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      <Github size={12} aria-hidden="true" />
                      <span>{project.repoName ?? 'GitHub'}</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <h3 id="inspector-title" className="inspector-title">
                  {project.title} — {project.subtitle}
                </h3>
                <p className="inspector-role">{project.role}</p>
              </div>
              <button
                type="button"
                className="inspector-close"
                onClick={onClose}
                aria-label="Close architecture inspector"
              >
                <X size={19} />
              </button>
            </div>

            <div className="inspector-body">
              {/* Metrics Row */}
              <div className="inspector-metrics">
                {project.metrics.map((m) => (
                  <div key={m.label} className="inspector-metric">
                    <span className="im-label">{m.label}</span>
                    <span className="im-value">{m.value}</span>
                  </div>
                ))}
              </div>

              {/* Interactive Spring Tabs */}
              <div className="inspector-tabs" role="tablist" aria-label="Architecture breakdown">
                {INSPECTOR_TABS.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.key}
                    className={`inspector-tab ${
                      activeTab === tab.key ? 'inspector-tab-active' : ''
                    }`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {activeTab === tab.key && (
                      <motion.span
                        layoutId="inspector-tab-pill"
                        className="inspector-tab-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <span className="inspector-tab-label">{tab.label}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  className="inspector-panel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="panel-head">
                    <h4 className="panel-headline">{activeContent.headline}</h4>
                    <span className="panel-artifact">{activeContent.artifactTag}</span>
                  </div>
                  <p className="panel-summary">{activeContent.summary}</p>
                  <ul className="panel-bullets">
                    {activeContent.bullets.map((bullet) => (
                      <li key={bullet}>
                        <CheckCircle2 size={15} className="bullet-check" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* Interactive Diagram / Visual Frame Viewer */}
              {activeDiagram && (
                <div className="inspector-visuals">
                  <div className="visuals-header">
                    <div>
                      <h4 className="visuals-title">System Diagrams &amp; Visual Preview Frames</h4>
                      <p className="visuals-sub">
                        Drop PNG/SVG screenshots or ERDs into <code>public/diagrams/</code> and set{' '}
                        <code>imageSrc</code> inside <code>src/data/portfolioData.ts</code>.
                      </p>
                    </div>
                    <div className="visual-switcher" role="tablist" aria-label="Select diagram frame">
                      {project.diagrams.map((d, i) => (
                        <button
                          key={d.id}
                          type="button"
                          role="tab"
                          aria-selected={i === diagramIdx}
                          className={`visual-switch-btn ${
                            i === diagramIdx ? 'visual-switch-active' : ''
                          }`}
                          onClick={() => setDiagramIdx(i)}
                        >
                          {d.type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="visual-frame">
                    {activeDiagram.imageSrc ? (
                      <img
                        src={activeDiagram.imageSrc}
                        alt={activeDiagram.title}
                        className="visual-frame-img"
                      />
                    ) : (
                      <div className="visual-placeholder-stage">
                        <div className="vp-top">
                          <span className="vp-badge">
                            <ImagePlus size={15} aria-hidden="true" />
                            <span>Drop-In Visual Frame · {activeDiagram.type}</span>
                          </span>
                          <code className="vp-path">{activeDiagram.filenameHint}</code>
                        </div>

                        <div className="vp-flow" aria-hidden="true">
                          {activeDiagram.nodes.map((node, nIdx) => (
                            <span key={node} className="vp-node-group">
                              <span className="vp-node">{node}</span>
                              {nIdx < activeDiagram.nodes.length - 1 && (
                                <span className="vp-arrow">→</span>
                              )}
                            </span>
                          ))}
                        </div>

                        <div className="vp-caption">
                          <strong>{activeDiagram.title}</strong>
                          <span>{activeDiagram.caption}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
