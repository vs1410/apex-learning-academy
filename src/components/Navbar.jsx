import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, GraduationCap } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Methodology', href: '#methodology' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Stories', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="announcement-bar">
        <div className="container announcement-bar__inner">
          <span className="announcement-bar__badge">2027–28 Admissions</span>
          <p className="announcement-bar__text">
            Diagnostic Scholarship Test dates open for April &amp; May cohorts.{' '}
            <a href="#admissions" className="announcement-bar__link">
              Reserve a counselling slot &rarr;
            </a>
          </p>
        </div>
      </div>

      <nav className="navbar container" aria-label="Main Navigation">
        <a href="#top" className="brand" aria-label="Apex Learning Academy Home">
          <span className="brand__mark" aria-hidden="true">
            <GraduationCap size={20} strokeWidth={2.2} />
          </span>
          <span className="brand__text">
            <span className="brand__name">Apex Learning</span>
            <span className="brand__sub">ACADEMY</span>
          </span>
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-links__item">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a
            href="#admissions"
            className="btn btn--primary btn--sm"
            onClick={() => onOpenEnquiry?.('')}
          >
            Book Counselling
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer__inner container">
          <ul className="mobile-drawer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mobile-drawer__link"
                  onClick={handleLinkClick}
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#admissions"
            className="btn btn--primary btn--full"
            onClick={() => {
              handleLinkClick();
              onOpenEnquiry?.('');
            }}
            tabIndex={mobileOpen ? 0 : -1}
          >
            Book Free Counselling
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
