import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { getWhatsAppEnquiryUrl, siteConfig } from '../config/siteConfig';
import { WhatsAppIcon } from './SocialIcons';
import '../styles/Navbar.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const whatsappUrl = getWhatsAppEnquiryUrl();

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleOutsideClick);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleOutsideClick);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getDesktopLinkClass = ({ isActive }) =>
    isActive ? 'navbar__link navbar__link--active' : 'navbar__link';

  const getMobileLinkClass = ({ isActive }) =>
    isActive
      ? 'navbar__mobile-link navbar__mobile-link--active'
      : 'navbar__mobile-link';

  return (
    <header className="navbar" ref={headerRef}>
      <div className="container navbar__inner">
        <Link
          to="/"
          className="navbar__brand"
          aria-label={`${siteConfig.brand.name} Home`}
          onClick={closeMenu}
        >
          <img
            src="/favicon.png"
            alt=""
            aria-hidden="true"
            className="navbar__logo-img"
          />
          <span className="navbar__brand-text">
            <span className="navbar__brand-lead">
              {siteConfig.brand.nameLead}
            </span>{' '}
            <span className="navbar__brand-accent">
              {siteConfig.brand.nameAccent}
            </span>
          </span>
        </Link>

        <nav className="navbar__nav" aria-label="Primary Navigation">
          <ul className="navbar__list">
            {siteConfig.navLinks.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={Boolean(item.end)}
                  className={getDesktopLinkClass}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__whatsapp"
            aria-label="WhatsApp Enquiry with Prayagraj E-Marketing"
          >
            <WhatsAppIcon size={16} />
            <span>{siteConfig.whatsappCta.shortLabel}</span>
          </a>

          <Link to={siteConfig.cta.path} className="navbar__cta">
            <span>{siteConfig.cta.label}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            className="navbar__toggle"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={
              isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
          >
            {isMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation-menu"
          className="navbar__mobile-menu fadeIn"
          aria-label="Mobile Navigation"
        >
          <div className="container navbar__mobile-inner">
            <ul className="navbar__mobile-list">
              {siteConfig.navLinks.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={Boolean(item.end)}
                    className={getMobileLinkClass}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="navbar__mobile-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="navbar__mobile-whatsapp"
                onClick={closeMenu}
              >
                <WhatsAppIcon size={17} />
                <span>{siteConfig.whatsappCta.label}</span>
              </a>

              <Link
                to={siteConfig.cta.path}
                className="navbar__mobile-cta"
                onClick={closeMenu}
              >
                <span>{siteConfig.cta.label}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
