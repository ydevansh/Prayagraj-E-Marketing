import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import '../styles/TopBar.css';

function SocialIcon({ id }) {
  switch (id) {
    case 'facebook':
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'whatsapp':
      return <MessageCircle size={14} strokeWidth={2} aria-hidden="true" />;
    default:
      return null;
  }
}

function TopBar() {
  const { contact, socials } = siteConfig;

  const handleSocialClick = (event, social) => {
    if (social.isPlaceholder || !social.url || social.url === '#') {
      event.preventDefault();
    }
  };

  return (
    <div className="topbar" role="region" aria-label="Contact information">
      <div className="container topbar__inner">
        <div className="topbar__info">
          <span className="topbar__item">
            <Mail size={14} className="topbar__icon" aria-hidden="true" />
            <span>{contact.email}</span>
          </span>

          <span className="topbar__divider" aria-hidden="true" />

          <span className="topbar__item">
            <Phone size={14} className="topbar__icon" aria-hidden="true" />
            <span>{contact.phone}</span>
          </span>

          <span className="topbar__divider topbar__divider--location" aria-hidden="true" />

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
              className="topbar__social-link"
              aria-label={
                social.isPlaceholder
                  ? `${social.label} (placeholder)`
                  : social.label
              }
              title={
                social.isPlaceholder
                  ? `${social.label} — configure link in siteConfig.js`
                  : social.label
              }
              target={social.isPlaceholder ? undefined : '_blank'}
              rel={social.isPlaceholder ? undefined : 'noopener noreferrer'}
              onClick={(event) => handleSocialClick(event, social)}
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
