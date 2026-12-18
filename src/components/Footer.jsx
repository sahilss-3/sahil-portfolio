import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span className="brand-mark" style={{ fontSize: '1.25rem' }}>
            SS<span className="brand-mark-dot">.</span>
          </span>
          <span>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </span>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
          <a href="#home" aria-label="Back to top">
            Top <ArrowUp size={13} style={{ display: 'inline', verticalAlign: '-2px' }} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
