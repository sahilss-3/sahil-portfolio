import { useEffect, useState } from 'react';
import { Award, CheckCircle2, ExternalLink, Eye, Sparkles, X } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

function CertificatePreviewModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" style={{ maxWidth: 780 }}>
        <div className="modal-header">
          <div>
            <span className="eyebrow">{item.issuer || item.context}</span>
            <h3 id="cert-modal-title" className="project-title" style={{ marginTop: 6 }}>
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div style={{ marginTop: '1.1rem' }}>
          {item.previewImage ? (
            <figure className="gallery-item" style={{ marginBottom: '1rem' }}>
              <img
                src={item.previewImage}
                alt={`${item.title} document preview`}
                style={{ height: 'auto', maxHeight: 460 }}
              />
              {item.secondaryImage ? (
                <img
                  src={item.secondaryImage}
                  alt={`${item.title} Part 1 credential preview`}
                  style={{ height: 'auto', maxHeight: 420, borderTop: '1px solid var(--border-subtle)' }}
                />
              ) : null}
              <figcaption>
                {item.date ? `Issued: ${item.date}` : item.context}
                {item.credentialId ? ` · Credential ID: ${item.credentialId}` : ''}
              </figcaption>
            </figure>
          ) : null}

          {item.description ? (
            <p className="project-summary">{item.description}</p>
          ) : null}

          {item.verifyUrl ? (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
              <a
                href={item.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Verify Credential Online</span>
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function AchievementsSection() {
  const [showArchive, setShowArchive] = useState(false);
  const [selectedCredential, setSelectedCredential] = useState(null);

  const resumeCerts = CERTIFICATIONS.filter((cert) => cert.source === 'resume');
  const archiveCerts = CERTIFICATIONS.filter((cert) => cert.source === 'archive');
  const displayedCerts = showArchive ? CERTIFICATIONS : resumeCerts;

  return (
    <section id="achievements" className="section section-alt" aria-labelledby="achievements-heading">
      <div className="container">
        <SectionHeader
          titleId="achievements-heading"
          eyebrow="CERTIFICATIONS & ACHIEVEMENTS"
          title="Credentials and"
          accent="milestones."
          rightSlot={
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              aria-expanded={showArchive}
              onClick={() => setShowArchive((prev) => !prev)}
            >
              <Award size={15} aria-hidden="true" />
              <span>
                {showArchive
                  ? `Showing All (${CERTIFICATIONS.length})`
                  : `View Additional Certificates (+${archiveCerts.length})`}
              </span>
            </button>
          }
        />

        <div className="achievements-layout">
          <div>
            <h3 className="coursework-title" style={{ marginBottom: '1rem' }}>
              Verified Certifications ({displayedCerts.length})
            </h3>
            <div className="cert-grid">
              {displayedCerts.map((cert) => (
                <article key={cert.id} className="cert-card cert-card--interactive">
                  <div>
                    <div className="cert-card-top-row">
                      <span className="cert-issuer">{cert.issuer}</span>
                      <button
                        type="button"
                        className="cert-preview-trigger"
                        onClick={() => setSelectedCredential(cert)}
                        aria-label={`Preview ${cert.title}`}
                      >
                        <Eye size={13} aria-hidden="true" />
                        <span>Preview</span>
                      </button>
                    </div>
                    <h4 className="cert-title">{cert.title}</h4>
                  </div>

                  <div className="cert-meta">
                    <span>
                      <CheckCircle2
                        size={13}
                        style={{ display: 'inline', marginRight: 5, verticalAlign: '-2px', color: 'var(--forest-700)' }}
                        aria-hidden="true"
                      />
                      {cert.date}
                    </span>
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-verify-link"
                      >
                        <span>Verify</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    ) : cert.credentialId ? (
                      <span>ID: {cert.credentialId}</span>
                    ) : (
                      <span>Verified Credential</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="coursework-title" style={{ marginBottom: '1rem' }}>
              Activities & Achievements
            </h3>
            <div className="activities-stack">
              {ACHIEVEMENTS.map((item) => (
                <article key={item.id} className="activity-card">
                  <div className="cert-card-top-row">
                    <div className="activity-context">
                      <Sparkles size={13} style={{ display: 'inline', marginRight: 5, verticalAlign: '-2px' }} aria-hidden="true" />
                      {item.context}
                    </div>
                    {item.previewImage ? (
                      <button
                        type="button"
                        className="cert-preview-trigger"
                        onClick={() => setSelectedCredential(item)}
                        aria-label={`View ${item.title} visual`}
                      >
                        <Eye size={13} aria-hidden="true" />
                        <span>View</span>
                      </button>
                    ) : null}
                  </div>
                  <h4 className="activity-title">{item.title}</h4>
                  <p className="activity-desc">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CertificatePreviewModal
        item={selectedCredential}
        onClose={() => setSelectedCredential(null)}
      />
    </section>
  );
}
