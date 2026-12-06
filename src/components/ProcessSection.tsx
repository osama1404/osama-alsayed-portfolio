import { motion } from 'framer-motion';
import { PROCESS_STAGES } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import './ProcessSection.css';

export default function ProcessSection() {
  return (
    <section id="process" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-eyebrow">How I Work</span>
          <h2 className="section-title">Three Steps From Discovery to Delivery</h2>
          <p className="section-subtitle">
            A structured execution loop that clarifies business rules upfront, models clean schemas
            and state logic, and validates every release with automated QA.
          </p>
        </motion.div>

        <ol className="process-stages">
          {PROCESS_STAGES.map((stage, idx) => (
            <motion.li
              key={stage.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.38, delay: idx * 0.08 }}
            >
              <SpotlightCard className="process-spotlight" glowColor="rgba(34, 211, 238, 0.13)">
                <div className="process-card-inner">
                  <div className="process-top-line">
                    <span className="process-step-pill">{stage.step}</span>
                    {idx < PROCESS_STAGES.length - 1 && (
                      <span className="process-connector-bar" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="process-card-title">{stage.title}</h3>
                  <p className="process-card-desc">{stage.description}</p>
                  <div className="process-deliverable">{stage.deliverable}</div>
                </div>
              </SpotlightCard>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
