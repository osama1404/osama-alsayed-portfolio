import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  GitBranch,
  Github,
  Layers,
  Star,
  Workflow,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CONTACT_LINKS,
  GITHUB_REPOS_SNAPSHOT,
  type CaseStudy,
  type GitHubRepoItem,
  type ProjectFilterTab,
} from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import './CaseStudies.css';

interface CaseStudiesProps {
  onSelectProject: (project: CaseStudy) => void;
}

const FILTER_TABS: ProjectFilterTab[] = [
  'All',
  'Systems & Workflows',
  'GitHub Repos',
  'Web & UI',
];

interface RawGitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

function formatMonthYear(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function CaseStudies({ onSelectProject }: CaseStudiesProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterTab>('All');
  const [repos, setRepos] = useState<GitHubRepoItem[]>(GITHUB_REPOS_SNAPSHOT);
  const [syncState, setSyncState] = useState<'snapshot' | 'live'>('snapshot');

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://api.github.com/users/${CONTACT_LINKS.githubUsername}/repos?per_page=100&sort=updated`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: RawGitHubRepo[] | null) => {
        if (!Array.isArray(data) || data.length === 0) return;

        const snapshotByName = new Map(
          GITHUB_REPOS_SNAPSHOT.map((item) => [item.name.toLowerCase(), item])
        );

        const merged: GitHubRepoItem[] = data
          .filter((r) => {
            const lower = r.name.toLowerCase();
            if (
              r.fork ||
              lower === CONTACT_LINKS.githubUsername.toLowerCase() ||
              lower === 'osama-alsayed-portfolio'
            ) {
              return false;
            }
            const hasPreset = snapshotByName.has(lower);
            return hasPreset || Boolean(r.description && r.description.trim().length > 0);
          })
          .map((r) => {
            const preset = snapshotByName.get(r.name.toLowerCase());
            return {
              name: r.name,
              description: r.description || preset?.description || '',
              language: r.language || preset?.language || 'TypeScript',
              html_url: r.html_url,
              homepage: r.homepage,
              topics: r.topics && r.topics.length > 0 ? r.topics : preset?.topics ?? [],
              stargazers_count: r.stargazers_count,
              forks_count: r.forks_count,
              pushed_at: r.pushed_at,
              filterGroups: preset?.filterGroups ?? ['All', 'GitHub Repos'],
              highlightTag: preset?.highlightTag ?? `${r.language ?? 'Code'} Repository`,
            };
          });

        if (merged.length > 0) {
          setRepos(merged);
          setSyncState('live');
        }
      })
      .catch(() => {
        // Keep verified snapshot silently when offline or rate-limited
      });

    return () => controller.abort();
  }, []);

  const visibleCaseStudies = useMemo(() => {
    if (activeFilter === 'GitHub Repos') return [];
    return CASE_STUDIES.filter((cs) => cs.filterGroups.includes(activeFilter));
  }, [activeFilter]);

  const visibleRepos = useMemo(() => {
    return repos.filter((repo) => repo.filterGroups.includes(activeFilter));
  }, [repos, activeFilter]);

  return (
    <section id="case-studies" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-eyebrow">Featured Case Studies &amp; GitHub Projects</span>
          <h2 className="section-title">Systems Architecture &amp; Live Repositories</h2>
          <p className="section-subtitle">
            Deep-dive case studies for <strong>Servio</strong> and <strong>Ask MEU</strong> paired
            with public repositories pulled from{' '}
            <a
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-gh-link"
            >
              github.com/{CONTACT_LINKS.githubUsername}
            </a>
            .
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div className="projects-toolbar">
          <div className="case-filter-bar" role="tablist" aria-label="Filter projects and repos">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab}
                className={`case-filter-btn ${activeFilter === tab ? 'case-filter-active' : ''}`}
                onClick={() => setActiveFilter(tab)}
              >
                {activeFilter === tab && (
                  <motion.span
                    layoutId="case-filter-pill"
                    className="case-filter-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="case-filter-label">{tab}</span>
              </button>
            ))}
          </div>

          <a
            href={CONTACT_LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="gh-sync-pill"
          >
            <Github size={14} aria-hidden="true" />
            <span>
              {syncState === 'live'
                ? `Live Sync · ${repos.length} Repos`
                : `github.com/${CONTACT_LINKS.githubUsername} · ${repos.length} Repos`}
            </span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        {/* Deep Case Studies (Servio & Ask MEU) */}
        {visibleCaseStudies.length > 0 && (
          <div className="cases-grid">
            {visibleCaseStudies.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.38, delay: idx * 0.06 }}
              >
                <SpotlightCard
                  className="case-spotlight"
                  glowColor={
                    project.id === 'ask-meu'
                      ? 'rgba(129, 140, 248, 0.16)'
                      : 'rgba(34, 211, 238, 0.16)'
                  }
                >
                  <div className="case-inner">
                    <div>
                      <div className="case-top-meta">
                        <span className="case-code">{project.indexLabel} · FEATURED CASE STUDY</span>
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="case-repo-pill"
                            aria-label={`Open ${project.title} GitHub repository`}
                          >
                            <Github size={12} aria-hidden="true" />
                            <span>Source</span>
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <h3 className="case-card-title">{project.title}</h3>
                      <p className="case-card-subtitle">{project.subtitle}</p>
                      <p className="case-card-role">{project.role}</p>
                      <p className="case-card-summary">{project.summary}</p>
                    </div>

                    <div className="case-blueprint-box">
                      <div className="blueprint-head">
                        <Layers size={14} aria-hidden="true" />
                        <span>
                          {project.diagrams.some((d) => d.imageSrc)
                            ? 'Diagrams & Screenshots Linked'
                            : `${project.diagrams.length} Diagram / Screenshot Slots Ready`}
                        </span>
                      </div>
                      <div className="blueprint-nodes" aria-hidden="true">
                        {project.diagrams[0]?.nodes.slice(0, 4).map((node, nodeIdx) => (
                          <span key={node} className="bp-node-wrap">
                            <span className="bp-node">{node}</span>
                            {nodeIdx < Math.min(3, (project.diagrams[0]?.nodes.length ?? 1) - 1) && (
                              <span className="bp-arrow">→</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="case-bottom">
                      <div className="case-tags">
                        {project.stackTags.map((tag) => (
                          <span key={tag} className="case-tag-chip">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        className="btn btn-primary case-inspect-btn"
                        onClick={() => onSelectProject(project)}
                      >
                        <span className="case-btn-left">
                          <Workflow size={15} aria-hidden="true" />
                          <span>Open Architecture Inspector</span>
                        </span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        )}

        {/* GitHub Repositories Grid */}
        {visibleRepos.length > 0 && (
          <div className="repos-section">
            <div className="repos-subhead">
              <div className="repos-subhead-title">
                <GitBranch size={16} aria-hidden="true" />
                <h3>GitHub Repositories ({visibleRepos.length})</h3>
              </div>
              <span className="repos-subhead-hint">
                Extracted from github.com/{CONTACT_LINKS.githubUsername}
              </span>
            </div>

            <div className="repos-grid">
              {visibleRepos.map((repo, idx) => (
                <motion.article
                  key={repo.name}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.32, delay: idx * 0.04 }}
                >
                  <SpotlightCard className="repo-card" glowColor="rgba(52, 211, 153, 0.13)">
                    <div className="repo-inner">
                      <div>
                        <div className="repo-top-row">
                          <span className="repo-highlight">{repo.highlightTag}</span>
                          {repo.language && (
                            <span className="repo-lang">
                              <span
                                className={`lang-dot ${
                                  repo.language === 'TypeScript' ? 'lang-ts' : 'lang-js'
                                }`}
                                aria-hidden="true"
                              />
                              {repo.language}
                            </span>
                          )}
                        </div>

                        <h4 className="repo-name">{repo.name}</h4>
                        <p className="repo-desc">
                          {repo.description ||
                            `${repo.language ?? 'Software'} repository on GitHub.`}
                        </p>
                      </div>

                      <div className="repo-footer">
                        {repo.topics.length > 0 && (
                          <div className="repo-topics">
                            {repo.topics.slice(0, 4).map((topic) => (
                              <span key={topic} className="repo-topic-chip">
                                {topic}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="repo-links-row">
                          <span className="repo-meta-stats">
                            <Star size={13} aria-hidden="true" />
                            <span>{repo.stargazers_count}</span>
                            <span aria-hidden="true">·</span>
                            <span>{formatMonthYear(repo.pushed_at)}</span>
                          </span>

                          <div className="repo-action-links">
                            {repo.homepage && (
                              <a
                                href={repo.homepage}
                                target="_blank"
                                rel="noreferrer"
                                className="repo-link-btn"
                              >
                                <span>Live</span>
                                <ArrowUpRight size={13} aria-hidden="true" />
                              </a>
                            )}
                            <a
                              href={repo.html_url}
                              target="_blank"
                              rel="noreferrer"
                              className="repo-link-btn repo-link-primary"
                            >
                              <Github size={13} aria-hidden="true" />
                              <span>Repository</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
