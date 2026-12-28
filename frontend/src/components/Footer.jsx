import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { getWhatsAppEnquiryUrl, siteConfig } from '../config/siteConfig';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { coreServices } from '../data/servicesData';
import '../styles/Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const { brand, contact, instagramAccounts, navLinks, whatsappCta } =
    siteConfig;
  const whatsappUrl = getWhatsAppEnquiryUrl();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Brand & Instagram Social Channels */}
        <div className="footer__brand-col">
          <Link to="/" className="footer__brand">
            <img
              src="/favicon.png"
              alt=""
              aria-hidden="true"
              className="footer__logo-img"
            />
            <span className="footer__brand-text">
              <span className="footer__brand-lead">{brand.nameLead}</span>{' '}
              <span className="footer__brand-accent">{brand.nameAccent}</span>
            </span>
          </Link>

          <p className="footer__tagline">{brand.tagline}</p>

          <div className="footer__socials" aria-label="Instagram Accounts">
            <p className="footer__socials-title">Follow Us on Instagram</p>
            <div className="footer__instagram-list">
              {instagramAccounts.map((account) => (
                <a
                  key={account.id}
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__instagram-link"
                >
                  <span className="footer__instagram-icon" aria-hidden="true">
                    <InstagramIcon size={16} />
                  </span>
                  <span className="footer__instagram-meta">
                    <span className="footer__instagram-role">
                      {account.roleLabel}
                    </span>
                    <strong className="footer__instagram-handle">
                      {account.handle}
                    </strong>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer__cta-group">
            <Link to="/contact" className="primary-btn footer__cta-btn">
              <span>Get Free Consultation</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="footer__col">
          <h3 className="footer__heading">Company</h3>
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="footer__link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Core Services */}
        <div className="footer__col">
          <h3 className="footer__heading">Core Services</h3>
          <ul className="footer__links">
            {coreServices.slice(0, 6).map((service) => (
              <li key={service.id}>
                <Link to={`/services/${service.slug}`} className="footer__link">
                  {service.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/services" className="footer__link">
                View All 10 Services
              </Link>
            </li>
          </ul>
        </div>

        {/* Official Contact & Primary WhatsApp Enquiry */}
        <div className="footer__col">
          <h3 className="footer__heading">Get In Touch</h3>
          <ul className="footer__contact-list">
            <li className="footer__contact-item">
              <Mail size={15} aria-hidden="true" />
              <a href={contact.emailHref} className="footer__contact-link">
                {contact.email}
              </a>
            </li>
            <li className="footer__contact-item">
              <Phone size={15} aria-hidden="true" />
              <a href={contact.phoneHref} className="footer__contact-link">
                {contact.phone}
              </a>
            </li>
            <li className="footer__contact-item">
              <MapPin size={15} aria-hidden="true" />
              <span>{contact.location}</span>
            </li>
          </ul>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__whatsapp-btn"
          >
            <WhatsAppIcon size={17} />
            <span>{whatsappCta.label}</span>
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            &copy; {CURRENT_YEAR} {brand.name}. All rights reserved.
          </p>
          <p className="footer__bottom-note">
            Digital Marketing • Video Editing • Ads • Websites • Branding
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
