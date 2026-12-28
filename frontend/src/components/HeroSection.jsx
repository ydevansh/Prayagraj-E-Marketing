import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Megaphone,
  Palette,
  PhoneCall,
  Sparkles,
  TrendingUp,
  Video,
} from 'lucide-react';
import { getWhatsAppEnquiryUrl, siteConfig } from '../config/siteConfig';
import { WhatsAppIcon } from './SocialIcons';
import '../styles/HeroSection.css';

const AGENCY_PILLARS = [
  {
    id: 'video',
    label: 'Reels & Video Editing',
    icon: Video,
  },
  {
    id: 'ads',
    label: 'Meta & Google Ads',
    icon: Megaphone,
  },
  {
    id: 'web',
    label: 'Websites & Branding',
    icon: Globe,
  },
];

// Illustrative agency capabilities shown in the hero studio showcase
const STUDIO_HIGHLIGHTS = [
  {
    id: 'reels',
    title: 'Reels & Video Production',
    subtitle: 'Engaging short-form reels & ad films for social reach',
    badge: 'Video',
    icon: Video,
    tone: 'gradient',
  },
  {
    id: 'advertising',
    title: 'Performance Advertising',
    subtitle: 'Instagram, Facebook & Google Ads targeted for enquiries',
    badge: 'Ads',
    icon: TrendingUp,
    tone: 'blue',
  },
  {
    id: 'web-brand',
    title: 'Websites & Brand Identity',
    subtitle: 'Modern business websites, logos & campaign creatives',
    badge: 'Design',
    icon: Palette,
    tone: 'indigo',
  },
];

function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__backdrop" aria-hidden="true">
        <span className="hero__glow hero__glow--blue" />
        <span className="hero__glow hero__glow--accent" />
      </div>

      <div className="container hero__grid">
        {/* Left Column: Agency Headline, Value Prop, CTAs & Capabilities */}
        <div className="hero__content fadeIn">
          <span className="eyebrow hero__eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>Digital Marketing Agency • Prayagraj</span>
          </span>

          <h1 id="hero-heading" className="hero__title slideUp">
            Grow Your Business With{' '}
            <span className="gradient-text">Powerful Digital Marketing</span>
          </h1>

          <p className="hero__description slideUp">
            From engaging reels and creative advertisements to professional
            websites, we help your business build a powerful online presence.
          </p>

          <div className="hero__actions slideUp">
            <a
              href={getWhatsAppEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__whatsapp-primary hero__cta-btn"
            >
              <WhatsAppIcon size={18} />
              <span>{siteConfig.whatsappCta.label}</span>
            </a>

            <a href="#services" className="primary-btn hero__cta-btn">
              <span>Explore Our Services</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__quick-enquiry slideUp">
            <Link to="/contact" className="hero__consultation-link">
              <PhoneCall size={14} aria-hidden="true" />
              <span>Get Free Consultation</span>
            </Link>
            <span className="hero__quick-sep" aria-hidden="true">
              •
            </span>
            <a
              href={siteConfig.contact.emailHref}
              className="hero__email-link"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          <ul className="hero__pillars slideUp" aria-label="Core agency focus">
            {AGENCY_PILLARS.map((pillar) => {
              const PillarIcon = pillar.icon;
              return (
                <li key={pillar.id} className="hero__pillar-item">
                  <span className="hero__pillar-icon" aria-hidden="true">
                    <PillarIcon size={17} />
                  </span>
                  <span className="hero__pillar-label">{pillar.label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Column: Creative Agency Studio Visual Composition */}
        <div className="hero__visual fadeIn" aria-hidden="true">
          <div className="hero__visual-frame">
            <div className="hero__float-badge hero__float-badge--top float">
              <span className="hero__float-icon hero__float-icon--blue">
                <CheckCircle2 size={16} />
              </span>
              <div>
                <span className="hero__float-title">Full-Service Agency</span>
                <span className="hero__float-sub">Video • Ads • Web</span>
              </div>
            </div>

            <div className="card hero__showcase">
              <div className="hero__showcase-header">
                <div className="hero__showcase-title-group">
                  <span className="hero__showcase-dot" />
                  <span className="hero__showcase-heading">
                    Agency Growth Stack
                  </span>
                </div>
                <span className="hero__showcase-pill">
                  <Sparkles size={13} />
                  <span>Client-Focused</span>
                </span>
              </div>

              <div className="hero__showcase-list">
                {STUDIO_HIGHLIGHTS.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div key={item.id} className="hero__showcase-row hoverLift">
                      <span
                        className={`hero__row-icon hero__row-icon--${item.tone}`}
                      >
                        <ItemIcon size={19} />
                      </span>

                      <div className="hero__row-body">
                        <span className="hero__row-title">{item.title}</span>
                        <span className="hero__row-sub">{item.subtitle}</span>
                      </div>

                      <span className="hero__row-badge">{item.badge}</span>
                    </div>
                  );
                })}
              </div>

              <div className="hero__showcase-footer">
                <span className="hero__showcase-footer-label">
                  Creative content built to convert visitors into leads
                </span>
                <span className="hero__showcase-bars">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            </div>

            <div className="hero__float-badge hero__float-badge--bottom float">
              <span className="hero__float-icon gradient-bg">
                <TrendingUp size={15} />
              </span>
              <div>
                <span className="hero__float-title">Conversion Driven</span>
                <span className="hero__float-sub">Built for enquiries</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
