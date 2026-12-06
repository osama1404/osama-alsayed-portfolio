import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  SKILL_CATEGORIES,
  SKILL_ITEMS,
  type SkillCategory,
} from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import './SkillsMatrix.css';

export default function SkillsMatrix() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILL_ITEMS;
    return SKILL_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-eyebrow">Skills &amp; Stack Matrix</span>
          <h2 className="section-title">Analytical Capabilities &amp; Technical Tooling</h2>
          <p className="section-subtitle">
            Filter across analysis, relational data modeling, Agile QA workflows, and web
            engineering fundamentals.
          </p>
        </motion.div>

        <div className="skills-filter-row" role="tablist" aria-label="Filter skills by category">
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`skills-filter-btn ${
                selectedCategory === category ? 'skills-filter-active' : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {selectedCategory === category && (
                <motion.span
                  layoutId="skills-filter-pill"
                  className="skills-filter-bg"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                />
              )}
              <span className="skills-filter-label">{category}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="skills-grid">
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22 }}
            >
              <SpotlightCard className="skill-card" glowColor="rgba(129, 140, 248, 0.16)">
                <div className="skill-card-inner">
                  <div className="skill-card-top">
                    <span className="skill-cat-tag">{skill.category}</span>
                  </div>
                  <h3 className="skill-card-title">{skill.name}</h3>
                  <p className="skill-card-summary">{skill.summary}</p>
                  <div className="skill-tools">
                    {skill.toolsOrMethods.map((tool) => (
                      <span key={tool} className="skill-tool-chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
