import { Code2, Database, GitBranch, Globe, Layout, Server } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const SKILL_ICONS = {
  programming: Code2,
  web: Globe,
  backend: Server,
  database: Database,
  tools: GitBranch,
  design: Layout,
};

export function SkillsSection() {
  return (
    <section id="skills" className="section section-alt" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          titleId="skills-heading"
          eyebrow="TECHNICAL SKILLS"
          title="Tools and"
          accent="technologies."
          subtitle="Core languages, frameworks, databases, and design tools applied across coursework and software builds."
        />

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => {
            const Icon = SKILL_ICONS[group.id] || Code2;
            return (
              <article key={group.id} className="skill-card">
                <div className="skill-card-head">
                  <h3 className="skill-card-title">{group.category}</h3>
                  <span className="skill-card-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                </div>
                <p className="skill-card-desc">{group.description}</p>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item.name} className="skill-pill">
                      <span>{item.name}</span>
                      <span className="skill-pill-meta">· {item.level}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
