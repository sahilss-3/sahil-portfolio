import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Film, FolderOpen, Github, Layers, Smartphone, X } from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  const tabs = useMemo(() => {
    if (!project) return [];
    if (project.id === 'techsaathi') {
      return [
        { id: 'screens', label: 'UI Designs (6)', icon: Smartphone },
        { id: 'wireframes', label: 'Wireframes & Flows (5)', icon: Layers },
        { id: 'promo', label: 'Promotional Video', icon: Film },
      ];
    }
    return [{ id: 'gallery', label: `Project Screenshots (${project.gallery?.length || 0})`, icon: Smartphone }];
  }, [project]);

  const [activeTab, setActiveTab] = useState('screens');

  useEffect(() => {
    if (!project) return undefined;
    setActiveTab(project.id === 'techsaathi' ? 'screens' : 'gallery');

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeItems =
    project.id === 'techsaathi'
      ? activeTab === 'wireframes'
        ? project.wireframes
        : project.uiScreens
      : project.gallery;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="eyebrow">{project.roleBadge || project.badge}</span>
            <h3 id="project-modal-title" className="project-title" style={{ marginTop: 6 }}>
              {project.title} — {project.subtitle}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details modal"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="project-summary" style={{ marginTop: '1rem' }}>
          {project.summary}
        </p>

        <div className="project-role">
          <strong>Overview & Contribution:</strong> {project.contribution}
        </div>

        {project.techStack?.length ? (
          <div className="project-stack" aria-label="Technologies">
            {project.techStack.map((tech) => (
              <span key={tech} className="stack-pill">
                {tech}
              </span>
            ))}
          </div>
        ) : null}

        {project.highlights?.length ? (
          <ul style={{ margin: '0 0 1.25rem', paddingLeft: '1.2rem', color: 'var(--ink-700)', fontSize: '0.9rem' }}>
            {project.highlights.map((item) => (
              <li key={item} style={{ marginBottom: '0.35rem' }}>
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="modal-tabs" role="tablist" aria-label={`${project.title} showcase views`}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`filter-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'promo' && project.promoVideo ? (
          <div className="promo-video-wrap">
            <video controls preload="metadata" aria-label="TechSaathi promotional concept video">
              <source src={project.promoVideo} type="video/mp4" />
              Your browser does not support embedded video playback.
            </video>
          </div>
        ) : (
          <div className="gallery-grid">
            {activeItems?.map((item) => (
              <figure key={item.src} className="gallery-item">
                <img src={item.src} alt={item.caption} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="project-actions" style={{ marginTop: '1.5rem' }}>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Visit Live Demo</span>
            </a>
          ) : null}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={15} aria-hidden="true" />
              <span>View GitHub Repository</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          ) : null}
          {project.materialsUrl ? (
            <a
              href={project.materialsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <FolderOpen size={15} aria-hidden="true" />
              <span>Open Project Materials</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          ) : null}
          {project.isConceptOnly ? (
            <span className="chip" style={{ fontSize: '0.8rem' }}>
              Design Thinking Concept — Not a Deployed Application
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
