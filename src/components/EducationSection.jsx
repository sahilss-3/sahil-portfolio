import { BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeader
          titleId="education-heading"
          eyebrow="EDUCATION"
          title="Academic"
          accent="foundation."
          subtitle="Consistent performance across core computer science engineering coursework."
        />

        <article className="education-card">
          <div>
            <span className="eyebrow">
              <GraduationCap size={15} aria-hidden="true" />
              {EDUCATION.period}
            </span>
            <h3 className="edu-degree">{EDUCATION.degree}</h3>
            <p className="edu-school">{EDUCATION.institution}</p>

            <div className="edu-scores-row" aria-label="Grade point averages">
              {EDUCATION.semesters.map((sem) => (
                <div key={sem.label} className="edu-score-box">
                  <div className="edu-score-val">{sem.score}</div>
                  <div className="edu-score-lbl">{sem.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="coursework-panel">
            <h4 className="coursework-title">
              <BookOpen size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} aria-hidden="true" />
              Relevant Focus & Coursework
            </h4>
            <div className="chip-grid">
              {EDUCATION.coursework.map((course) => (
                <span key={course} className="chip">
                  {course}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
