import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const INITIAL_TOUCHED = {
  name: false,
  email: false,
  subject: false,
  message: false,
};

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function validateField(name, value) {
  const trimmed = value.trim();
  if (name === 'name') {
    if (!trimmed || trimmed.length < 2) return 'Please enter your name (at least 2 characters).';
  }
  if (name === 'email') {
    if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
  }
  if (name === 'subject') {
    if (!trimmed || trimmed.length < 2) return 'Please add a short subject (at least 2 characters).';
  }
  if (name === 'message') {
    if (!trimmed || trimmed.length < 10) return 'Please write a message of at least 10 characters.';
  }
  return '';
}

function validateAll(values) {
  const nextErrors = {};
  Object.keys(values).forEach((key) => {
    const err = validateField(key, values[key]);
    if (err) nextErrors[key] = err;
  });
  return nextErrors;
}

export function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState({ checked: false, configured: true, missing: [] });

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setDeliveryStatus({
          checked: true,
          configured: Boolean(data?.email_delivery_configured),
          missing: Array.isArray(data?.missing_env_vars) ? data.missing_env_vars : [],
        });
      })
      .catch(() => {
        if (!active) return;
        setDeliveryStatus({
          checked: true,
          configured: false,
          missing: ['Backend API server (port 8000)'],
        });
      });
    return () => {
      active = false;
    };
  }, []);

  const errors = {};
  Object.keys(form).forEach((field) => {
    if (touched[field] || submitted) {
      const err = validateField(field, form[field]);
      if (err) errors[field] = err;
    }
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (feedback?.type === 'success') {
      setFeedback(null);
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFeedback(null);

    const allErrors = validateAll(form);
    if (Object.keys(allErrors).length > 0) {
      setFeedback({
        type: 'error',
        text: 'Please review the highlighted fields before sending.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        let errorMessage = 'Unable to deliver your message right now. Please try again.';
        if (Array.isArray(data?.detail) && data.detail.length > 0) {
          errorMessage = data.detail.map((item) => item.msg).join(' ');
        } else if (typeof data?.detail === 'string') {
          errorMessage = data.detail;
        }
        setFeedback({ type: 'error', text: errorMessage, showMailtoFallback: true });
        return;
      }

      setFeedback({
        type: 'success',
        text: data.message || "Your message has been delivered to Sahil's inbox.",
      });
      setForm(INITIAL_FORM);
      setTouched(INITIAL_TOUCHED);
      setSubmitted(false);
    } catch {
      setFeedback({
        type: 'error',
        text: `Could not connect to the email delivery backend. Please ensure the FastAPI server is running or email directly at ${PROFILE.email}.`,
        showMailtoFallback: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          titleId="contact-heading"
          eyebrow="CONTACT"
          title="Let's build"
          accent="together."
          subtitle="Open to internships, collaborative software builds, and learning opportunities."
        />

        <div className="contact-grid">
          <aside className="contact-info-card">
            <span className="eyebrow" style={{ color: 'var(--sage-300)' }}>
              DIRECT DETAILS
            </span>
            <h3 className="contact-info-title">Get in touch directly.</h3>
            <p className="contact-info-lead">
              Whether you want to discuss a web application, backend API, or student collaboration, feel free to send a note using the form or reach out directly.
            </p>

            <div className="contact-methods">
              <div className="contact-method-row">
                <div>
                  <span className="contact-method-label">Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-method-value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={12} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={12} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="contact-method-row">
                <div>
                  <span className="contact-method-label">Location</span>
                  <span className="contact-method-value">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="hero-actions" style={{ marginBottom: 0 }}>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.25)' }}
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.25)' }}
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                download="Sahil_Shinde_Resume.pdf"
                className="btn btn-secondary btn-sm"
                style={{ backgroundColor: '#f5f2ea', color: '#12331e', borderColor: '#f5f2ea' }}
              >
                <Download size={15} aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </aside>

          <div className="contact-form-card">
            {deliveryStatus.checked && !deliveryStatus.configured ? (
              <div className="form-notice" role="note">
                <strong>Email delivery setup note:</strong> Live SMTP delivery requires{' '}
                <code>{deliveryStatus.missing.join(', ')}</code> configured in <code>.env</code>{' '}
                (see <code>.env.example</code>) or your deployment environment variables.
              </div>
            ) : null}

            {feedback ? (
              <div
                className={`form-alert form-alert--${feedback.type}`}
                role={feedback.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                )}
                <div>
                  <div>{feedback.text}</div>
                  {feedback.showMailtoFallback ? (
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(form.message)}`}
                      className="form-fallback-link"
                    >
                      <Mail size={13} aria-hidden="true" />
                      <span>Send via your email client instead</span>
                    </a>
                  ) : null}
                </div>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Aarav Kulkarni"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name ? (
                    <span id="error-name" className="field-error">
                      {errors.name}
                    </span>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email ? (
                    <span id="error-email" className="field-error">
                      {errors.email}
                    </span>
                  ) : null}
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className="form-input"
                    placeholder="Internship inquiry, project collaboration, or question"
                    value={form.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.subject ? 'true' : undefined}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                  />
                  {errors.subject ? (
                    <span id="error-subject" className="field-error">
                      {errors.subject}
                    </span>
                  ) : null}
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    className="form-input"
                    placeholder="Share a brief note about what you'd like to collaborate on..."
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                  />
                  {errors.message ? (
                    <span id="error-message" className="field-error">
                      {errors.message}
                    </span>
                  ) : null}
                </div>
              </div>

              <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  <Send size={15} aria-hidden="true" />
                  <span>{submitting ? 'Delivering Message...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
