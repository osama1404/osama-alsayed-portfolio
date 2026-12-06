import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Play, Terminal } from 'lucide-react';
import { WORKFLOW_SCENARIOS, type SimulatorStageKey } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import './WorkflowSimulator.css';

const STAGES: { key: SimulatorStageKey; short: string }[] = [
  { key: 'requirements', short: '01. Requirements' },
  { key: 'schema', short: '02. Schema / Flow' },
  { key: 'validation', short: '03. Validation' },
];

export default function WorkflowSimulator() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stage, setStage] = useState<SimulatorStageKey>('requirements');

  const scenario = WORKFLOW_SCENARIOS[scenarioIdx];
  const activeStage = scenario.stages[stage];

  const handleAdvance = () => {
    const order: SimulatorStageKey[] = ['requirements', 'schema', 'validation'];
    const next = order[(order.indexOf(stage) + 1) % order.length];
    setStage(next);
  };

  return (
    <section id="simulator" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-eyebrow">Interactive System Trace</span>
          <h2 className="section-title">How Systems Connect: From Rule to Verification</h2>
          <p className="section-subtitle">
            Switch between live system traces and step through{' '}
            <strong>Requirements → Schema / Flow → Validation</strong> to see how business logic
            becomes testable software.
          </p>
        </motion.div>

        <SpotlightCard className="sim-shell" glowColor="rgba(52, 211, 153, 0.13)" tilt={false}>
          <div className="sim-inner">
            {/* Top Bar: Scenario Switcher */}
            <div className="sim-topbar">
              <div className="sim-scenario-tabs" role="tablist" aria-label="Select system scenario">
                {WORKFLOW_SCENARIOS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === scenarioIdx}
                    className={`sim-scenario-btn ${
                      idx === scenarioIdx ? 'sim-scenario-active' : ''
                    }`}
                    onClick={() => {
                      setScenarioIdx(idx);
                      setStage('requirements');
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <span className="sim-sys-tag">{scenario.systemTag}</span>
            </div>

            <div className="sim-trigger-bar">
              <Terminal size={14} aria-hidden="true" />
              <span>{scenario.trigger}</span>
            </div>

            {/* Stage Selector */}
            <div className="sim-stage-row">
              <div className="sim-stages" role="tablist" aria-label="System pipeline stage">
                {STAGES.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={stage === item.key}
                    className={`sim-stage-btn ${stage === item.key ? 'sim-stage-active' : ''}`}
                    onClick={() => setStage(item.key)}
                  >
                    {stage === item.key && (
                      <motion.span
                        layoutId="sim-stage-pill"
                        className="sim-stage-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <span className="sim-stage-label">{item.short}</span>
                  </button>
                ))}
              </div>

              <button type="button" className="btn btn-secondary sim-step-btn" onClick={handleAdvance}>
                <Play size={14} aria-hidden="true" />
                <span>Next Stage</span>
              </button>
            </div>

            {/* Animated Stage Inspector */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${scenario.id}-${stage}`}
                className="sim-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="sim-explain">
                  <span className="sim-badge">{activeStage.badge}</span>
                  <h3 className="sim-stage-title">{activeStage.title}</h3>
                  <p className="sim-stage-desc">{activeStage.description}</p>

                  <ul className="sim-outputs">
                    {activeStage.outputs.map((out) => (
                      <li key={out}>
                        <CheckCircle2 size={15} className="sim-out-icon" aria-hidden="true" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sim-code-window">
                  <div className="sim-code-head">
                    <span className="code-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="code-filename">{activeStage.codeLabel}</span>
                  </div>
                  <pre className="sim-code-pre">
                    <code>{activeStage.snippet.join('\n')}</code>
                  </pre>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
