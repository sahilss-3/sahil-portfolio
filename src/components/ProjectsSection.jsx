import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Code2,
  ExternalLink,
  FileText,
  FolderOpen,
  Github,
  Layers,
  Play,
  Radio,
  Smartphone,
  Trophy,
  Users,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { InteractiveText } from './InteractiveText';

const FILTERS = [
  { id: 'all', label: 'All Projects (4)' },
  { id: 'deployed', label: 'Deployed Apps' },
  { id: 'independent', label: 'Independent Build' },
  { id: 'concept', label: 'Design Concept' },
];

const CAPABILITY_ICONS = {
  anomaly: BarChart3,
  sensor: Radio,
  reliability: Layers,
};

export function ProjectsSection({ onInspectProject }) {
  const [filter, setFilter] = useState('all');

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  const featuredAwsense = visibleProjects.find((p) => p.id === 'awsense');
  const gridProjects = visibleProjects.filter((p) => p.id !== 'awsense');

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="projects-header-row">
          <div className="projects-header-left">
            <span className="eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              FEATURED PROJECTS
            </span>
            <h2 id="projects-heading" className="section-title" aria-label="Selected work.">
              <InteractiveText text="Selected" offset={0} />{' '}
              <em className="section-title-accent">
                <InteractiveText text="work." offset={9} />
              </em>
            </h2>
          </div>

          <p className="projects-header-intro">
            A collection of real projects, from hackathon solutions to independent builds and design concepts.
          </p>

          <div className="filter-tabs" role="group" aria-label="Filter projects by category">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-tab${filter === item.id ? ' is-active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Full-Width Featured Banner Card: AWSense */}
        {featuredAwsense ? (
          <article className="awsense-feature-card">
            <div className="awsense-feature-info">
              <div>
                <div className="awsense-badges-row">
                  <span className="awsense-badge">
                    <Trophy size={13} aria-hidden="true" />
                    <span>{featuredAwsense.badge}</span>
                  </span>
                  <span className="awsense-subbadge">{featuredAwsense.roleBadge}</span>
                </div>

                <button
                  type="button"
                  className="project-title-trigger project-title-trigger--light"
                  onClick={() => onInspectProject(featuredAwsense)}
                  aria-label="Inspect AWSense project details"
                >
                  <span className="awsense-title">{featuredAwsense.title}</span>
                  <ArrowUpRight size={24} aria-hidden="true" />
                </button>

                <p className="awsense-desc">{featuredAwsense.summary}</p>

                <div className="awsense-capabilities" aria-label="Key capabilities">
                  {featuredAwsense.capabilities.map((cap) => {
                    const Icon = CAPABILITY_ICONS[cap.id] || Activity;
                    return (
                      <div key={cap.id} className="awsense-cap-box">
                        <Icon size={17} aria-hidden="true" />
                        <span>{cap.label}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="awsense-tech-row" aria-label="Technologies used in AWSense">
                  {featuredAwsense.techStack.map((tech) => (
                    <span key={tech} className="awsense-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="awsense-actions">
                <a
                  href={featuredAwsense.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-cream btn-sm"
                >
                  <Play size={13} fill="currentColor" aria-hidden="true" />
                  <span>Live Demo</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>

                <a
                  href={featuredAwsense.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-cream btn-sm"
                >
                  <Github size={14} aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className="btn btn-ghost-cream btn-sm"
                  onClick={() => onInspectProject(featuredAwsense)}
                >
                  <span>View Details</span>
                </button>
              </div>
            </div>

            <div className="awsense-feature-preview">
              <div className="browser-frame">
                <img
                  src={featuredAwsense.coverImage}
                  alt={featuredAwsense.coverAlt}
                  loading="lazy"
                />
              </div>
            </div>
          </article>
        ) : null}

        {/* Secondary Row: CareerOS, SkillVerify, TechSaathi */}
        {gridProjects.length > 0 ? (
          <div className={`projects-row-grid projects-row-grid--count-${gridProjects.length}`}>
            {gridProjects.map((project) => {
              const BadgeIcon =
                project.id === 'careeros'
                  ? Users
                  : project.id === 'skillverify'
                    ? Code2
                    : Smartphone;

              return (
                <article key={project.id} className="showcase-card">
                  <div className="showcase-card-top">
                    <span className="showcase-badge">
                      <BadgeIcon size={13} aria-hidden="true" />
                      <span>{project.badge}</span>
                    </span>
                  </div>

                  {project.isMobileShowcase ? (
                    <div className="showcase-stage showcase-stage--phone">
                      <div className="phone-frame">
                        <div className="phone-notch" aria-hidden="true" />
                        <img
                          src={project.coverImage}
                          alt={project.coverAlt}
                          loading="lazy"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="showcase-stage showcase-stage--desktop">
                      <div className="desktop-frame">
                        <img
                          src={project.coverImage}
                          alt={project.coverAlt}
                          loading="lazy"
                        />
                      </div>
                    </div>
                  )}

                  <div className="showcase-body">
                    <button
                      type="button"
                      className="project-title-trigger"
                      onClick={() => onInspectProject(project)}
                      aria-label={`Inspect ${project.title} project details`}
                    >
                      <h3 className="showcase-title">{project.title}</h3>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </button>

                    <p className="showcase-desc">{project.summary}</p>

                    <div className="showcase-tags" aria-label={`Technologies used in ${project.title}`}>
                      {project.techStack.map((tech) => (
                        <span key={tech} className="stack-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="showcase-actions">
                      {project.id === 'careeros' ? (
                        <>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-sm"
                          >
                            <Play size={12} fill="currentColor" aria-hidden="true" />
                            <span>Live Demo</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                          >
                            <Github size={14} aria-hidden="true" />
                            <span>GitHub</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        </>
                      ) : null}

                      {project.id === 'skillverify' ? (
                        <>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-sm"
                          >
                            <Github size={14} aria-hidden="true" />
                            <span>GitHub</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => onInspectProject(project)}
                          >
                            <FileText size={14} aria-hidden="true" />
                            <span>View Details</span>
                          </button>
                        </>
                      ) : null}

                      {project.id === 'techsaathi' ? (
                        <>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => onInspectProject(project)}
                          >
                            <FileText size={14} aria-hidden="true" />
                            <span>View Case Study</span>
                          </button>
                          <a
                            href={project.materialsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                          >
                            <FolderOpen size={14} aria-hidden="true" />
                            <span>Project Materials</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        </>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
