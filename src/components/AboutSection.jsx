import { Download, ArrowUpRight } from 'lucide-react';
import { ABOUT, PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="section section-alt" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          titleId="about-heading"
          eyebrow="ABOUT ME"
          title="Practical engineering,"
          accent="grounded in curiosity."
          subtitle="Combining foundational computer science with clean backend APIs and accessible interface design."
        />

        <div className="about-grid">
          <div>
            <p className="about-lead">{ABOUT.summary}</p>
            <p className="about-body">{ABOUT.detail}</p>

            <div className="hero-actions" style={{ marginBottom: 0 }}>
              <a
                href={PROFILE.resumeUrl}
                download="Sahil_Shinde_Resume.pdf"
                className="btn btn-primary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
              <a href="#contact" className="btn btn-secondary">
                <span>Get in Touch</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="dossier-card" aria-label="Quick profile details">
            <dl className="dossier-list">
              {ABOUT.highlights.map((item) => (
                <div key={item.label} className="dossier-row">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
