import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { InteractiveHeadline } from './InteractiveHeadline';

const STAT_ICONS = {
  cgpa: GraduationCap,
  degree: Layers,
  grad: Calendar,
};

export function HeroSection({ onInspectProject }) {
  const spotlightProjects = [
    PROJECTS.find((p) => p.id === 'awsense'),
    PROJECTS.find((p) => p.id === 'techsaathi'),
  ].filter(Boolean);

  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      <div className="hero-botanical-bg" aria-hidden="true">
        <div className="hero-sage-sweep" />
        <svg className="hero-curve-svg" viewBox="0 0 1440 760" fill="none" preserveAspectRatio="none">
          <path
            d="M-60 610 C 260 540, 480 650, 760 440 C 1020 245, 1180 120, 1490 95"
            stroke="#689072"
            strokeWidth="1.4"
            strokeOpacity="0.45"
          />
          <path
            d="M120 710 C 420 620, 620 690, 920 490 C 1120 355, 1290 250, 1490 240"
            stroke="#b8ccb9"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
        </svg>
      </div>

      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              {PROFILE.heroEyebrow}
              <span className="eyebrow-rule" aria-hidden="true" />
            </span>

            <InteractiveHeadline />

            <p className="hero-bio">{PROFILE.heroBio}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                <span>Explore My Work</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Sahil_Shinde_Resume.pdf"
                className="btn btn-secondary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="hero-socials" aria-label="Social and direct contact links">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="GitHub profile (opens in new tab)"
                title="GitHub"
              >
                <Github size={18} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="LinkedIn profile (opens in new tab)"
                title="LinkedIn"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="social-icon-link"
                aria-label={`Email ${PROFILE.email}`}
                title={PROFILE.email}
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <picture>
                <source srcSet={PROFILE.portraitWebp} type="image/webp" />
                <img
                  src={PROFILE.portraitFallback}
                  alt="Portrait of Sahil Sunil Shinde outdoors against green foliage"
                  width="464"
                  height="464"
                  fetchPriority="high"
                />
              </picture>
            </div>

            <div className="hero-stats-stack" aria-label="Academic highlights">
              {PROFILE.stats.map((stat) => {
                const Icon = STAT_ICONS[stat.id] || GraduationCap;
                return (
                  <div key={stat.id} className="hero-stat-card">
                    <span className="hero-stat-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <div>
                      <div className="hero-stat-value">{stat.value}</div>
                      <div className="hero-stat-label">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="hero-featured-strip">
          <div className="strip-header">
            <span className="eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              HIGHLIGHTED WORK
            </span>
            <a href="#projects" className="strip-link">
              <span>View All Projects</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-featured-grid">
            {spotlightProjects.map((project) => (
              <article
                key={project.id}
                className={`spotlight-card spotlight-card--${project.featuredStyle}`}
              >
                <div className="spotlight-body">
                  <div>
                    <h2 className="spotlight-title">{project.title}</h2>
                    <p className="spotlight-desc">{project.summary}</p>
                  </div>

                  <div className="spotlight-tags">
                    {project.techStack.slice(0, 3).map((tag) => (
                      <span key={tag} className="tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div>
                    <button
                      type="button"
                      className="spotlight-cta"
                      aria-label={`Inspect ${project.title} details`}
                      onClick={() => onInspectProject(project)}
                    >
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className={`spotlight-media spotlight-media--${project.id}`}>
                  {project.isMobileShowcase ? (
                    <div className="phone-frame phone-frame--compact">
                      <div className="phone-notch" aria-hidden="true" />
                      <img src={project.coverImage} alt={project.coverAlt} loading="eager" />
                    </div>
                  ) : (
                    <img
                      src={project.spotlightImage || project.coverImage}
                      alt={project.coverAlt}
                      loading="eager"
                    />
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
