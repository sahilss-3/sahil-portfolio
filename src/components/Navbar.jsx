import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container">
        <nav className="nav-bar" aria-label="Primary navigation">
          <a href="#home" className="brand-link" aria-label={`${PROFILE.name} — Home`}>
            <span className="brand-mark">
              SS<span className="brand-mark-dot">.</span>
            </span>
            <span className="brand-name">{PROFILE.shortName}</span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a href="#contact" className="availability-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availabilityLabel}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </nav>

        {menuOpen ? (
          <div id="mobile-navigation" className="mobile-drawer">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        ) : null}
      </div>
    </header>
  );
}
