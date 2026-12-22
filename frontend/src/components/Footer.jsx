import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { coreServices } from '../data/servicesData';
import '../styles/Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Brand Column */}
        <div className="footer__brand-col">
          <Link to="/" className="footer__brand">
            <img
              src="/favicon.png"
              alt=""
              aria-hidden="true"
              className="footer__logo-img"
            />
            <span className="footer__brand-text">
              <span className="footer__brand-lead">
                {siteConfig.brand.nameLead}
              </span>{' '}
              <span className="footer__brand-accent">
                {siteConfig.brand.nameAccent}
              </span>
            </span>
          </Link>

          <p className="footer__tagline">{siteConfig.brand.tagline}</p>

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
            {siteConfig.navLinks.map((link) => (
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

        {/* Contact & WhatsApp Enquiry */}
        <div className="footer__col">
          <h3 className="footer__heading">Get In Touch</h3>
          <ul className="footer__contact-list">
            <li className="footer__contact-item">
              <Mail size={15} aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </li>
            <li className="footer__contact-item">
              <Phone size={15} aria-hidden="true" />
              <span>{siteConfig.contact.phone}</span>
            </li>
            <li className="footer__contact-item">
              <MapPin size={15} aria-hidden="true" />
              <span>{siteConfig.contact.location}</span>
            </li>
          </ul>

          <Link
            to="/contact?intent=whatsapp"
            className="footer__whatsapp-btn"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </Link>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            &copy; {CURRENT_YEAR} {siteConfig.brand.name}. All rights reserved.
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
