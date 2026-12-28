import { Mail, MapPin, Phone } from 'lucide-react';
import { getWhatsAppEnquiryUrl, siteConfig } from '../config/siteConfig';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';
import '../styles/TopBar.css';

function SocialIcon({ id }) {
  if (id === 'whatsapp') {
    return <WhatsAppIcon size={14} />;
  }
  if (id === 'instagram-main' || id === 'instagram-news') {
    return <InstagramIcon size={14} />;
  }
  return null;
}

function TopBar() {
  const { contact, socials } = siteConfig;
  const whatsappUrl = getWhatsAppEnquiryUrl();

  return (
    <div className="topbar" role="region" aria-label="Contact information">
      <div className="container topbar__inner">
        <div className="topbar__info">
          <a
            href={contact.emailHref}
            className="topbar__item topbar__item--link"
          >
            <Mail size={14} className="topbar__icon" aria-hidden="true" />
            <span>{contact.email}</span>
          </a>

          <span className="topbar__divider" aria-hidden="true" />

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="topbar__item topbar__item--link"
            aria-label={`WhatsApp Enquiry on ${contact.phone}`}
            title={`WhatsApp Enquiry: ${contact.phone}`}
          >
            <Phone size={14} className="topbar__icon" aria-hidden="true" />
            <span>{contact.phone}</span>
          </a>

          <span
            className="topbar__divider topbar__divider--location"
            aria-hidden="true"
          />

          <span className="topbar__item topbar__item--location">
            <MapPin size={14} className="topbar__icon" aria-hidden="true" />
            <span>{contact.location}</span>
          </span>
        </div>

        <div className="topbar__socials" aria-label="Social media links">
          {socials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              className={`topbar__social-link ${
                social.id === 'whatsapp' ? 'topbar__social-link--whatsapp' : ''
              }`}
              aria-label={social.label}
              title={social.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon id={social.id} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TopBar;
