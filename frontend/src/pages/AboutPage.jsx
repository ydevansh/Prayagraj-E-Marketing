import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Film,
  Globe,
  MapPin,
  Megaphone,
  PhoneCall,
  Sparkles,
  X,
} from 'lucide-react';
import CtaSection from '../components/CtaSection';
import { InstagramIcon, WhatsAppIcon } from '../components/SocialIcons';
import { getWhatsAppEnquiryUrl, siteConfig } from '../config/siteConfig';
import { agencyPillars, teamMembers } from '../data/teamData';
import '../styles/AboutPage.css';

const PILLAR_ICONS = {
  'video-studio': Film,
  'ads-social': Megaphone,
  'web-brand': Globe,
};

function AboutPage() {
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!selectedMember) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedMember(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedMember]);

  const whatsappUrl = getWhatsAppEnquiryUrl();
  const mainInstagram = siteConfig.instagramAccounts[0];

  return (
    <>
      {/* Clean Agency Intro */}
      <section className="section about-hero" aria-labelledby="about-heading">
        <div className="container about-hero__inner fadeIn">
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>About {siteConfig.brand.name}</span>
          </span>

          <h1 id="about-heading" className="about-hero__title">
            Helping Businesses Grow With{' '}
            <span className="gradient-text">Creative Digital Marketing</span>
          </h1>

          <p className="about-hero__lead">
            Based in {siteConfig.contact.location}, {siteConfig.brand.name}{' '}
            combines Reels production, targeted Meta Ads, branding, and custom
            websites to turn online attention into real enquiries.
          </p>

          <div className="about-hero__actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="about-hero__whatsapp-btn"
            >
              <WhatsAppIcon size={18} />
              <span>{siteConfig.whatsappCta.label}</span>
            </a>

            <Link to="/services" className="secondary-btn">
              <span>Explore Services</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <p className="about-hero__location">
            <MapPin size={15} aria-hidden="true" />
            <span>
              {siteConfig.contact.location} • Reels • Meta Ads • Websites •
              Branding
            </span>
          </p>
        </div>
      </section>

      {/* Clean Minimal Leadership Cards with View More Details Modal */}
      <section
        className="section section-muted about-team"
        aria-labelledby="team-heading"
      >
        <div className="container">
          <div className="about-team__header text-center fadeIn">
            <span className="eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>Meet Our Leadership</span>
            </span>
            <h2 id="team-heading" className="section-heading">
              The Team Behind{' '}
              <span className="gradient-text">{siteConfig.brand.name}</span>
            </h2>
            <p className="about-team__subtitle">
              Creative storytelling, modern web engineering, and growth strategy
              under one roof.
            </p>
          </div>

          <div className="about-team__grid">
            {teamMembers.map((member) => (
              <article key={member.id} className="about-team-card hoverLift">
                <div className="about-team-card__photo-wrap">
                  <img
                    src={member.image}
                    alt={member.imageAlt}
                    className="about-team-card__photo"
                    style={
                      member.imagePosition
                        ? { objectPosition: member.imagePosition }
                        : undefined
                    }
                    loading="lazy"
                  />
                </div>

                <div className="about-team-card__info">
                  <h3 className="about-team-card__name">{member.name}</h3>
                  <p className="about-team-card__role">{member.role}</p>

                  <div className="about-team-card__actions">
                    <button
                      type="button"
                      className="about-team-card__view-btn"
                      aria-haspopup="dialog"
                      onClick={() => setSelectedMember(member)}
                    >
                      <span>View More</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="about-team-card__wa"
                      aria-label={`WhatsApp ${member.name}`}
                    >
                      <WhatsAppIcon size={15} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Agency Core Pillars */}
      <section className="section about-pillars" aria-labelledby="pillars-heading">
        <div className="container">
          <div className="about-pillars__header text-center fadeIn">
            <span className="eyebrow">
              <span>What We Focus On</span>
            </span>
            <h2 id="pillars-heading" className="section-heading">
              Built Around{' '}
              <span className="gradient-text">Measurable Brand Presence</span>
            </h2>
            <p className="about-pillars__subtitle">
              From short-form video shoots and edits to paid campaigns and full
              websites, every service is structured to bring real enquiries.
            </p>
          </div>

          <div className="about-pillars__grid">
            {agencyPillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Sparkles;
              return (
                <article
                  key={pillar.id}
                  className="card about-pillar-card hoverLift"
                >
                  <span className="about-pillar-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <h3 className="about-pillar-card__title">{pillar.title}</h3>
                  <p className="about-pillar-card__text">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection />

      {selectedMember && (
        <div
          className="team-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-modal-title"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="card team-modal__dialog fadeIn"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="team-modal__close"
              onClick={() => setSelectedMember(null)}
              aria-label="Close member details modal"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="team-modal__grid">
              <div className="team-modal__media">
                <img
                  src={selectedMember.image}
                  alt={selectedMember.imageAlt}
                  className="team-modal__photo"
                  style={
                    selectedMember.imagePosition
                      ? { objectPosition: selectedMember.imagePosition }
                      : undefined
                  }
                />
              </div>

              <div className="team-modal__content">
                <span className="eyebrow team-modal__eyebrow">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>{selectedMember.role}</span>
                </span>

                <h3 id="team-modal-title" className="team-modal__title">
                  {selectedMember.name}
                </h3>

                <p className="team-modal__bio">{selectedMember.fullBio}</p>

                {selectedMember.specialties?.length > 0 && (
                  <ul
                    className="team-modal__tags"
                    aria-label={`${selectedMember.name} core skills`}
                  >
                    {selectedMember.specialties.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                )}

                {selectedMember.highlights?.length > 0 && (
                  <>
                    <h4 className="team-modal__list-title">Key Focus Areas</h4>
                    <ul className="team-modal__highlights">
                      {selectedMember.highlights.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={16} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <div className="team-modal__actions">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="team-modal__wa-btn"
                  >
                    <WhatsAppIcon size={16} />
                    <span>Connect on WhatsApp</span>
                  </a>

                  {selectedMember.portfolioUrl && (
                    <a
                      href={selectedMember.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-btn"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>{selectedMember.portfolioLabel || 'View Portfolio'}</span>
                    </a>
                  )}

                  {selectedMember.contactPath && (
                    <Link
                      to={selectedMember.contactPath}
                      className="secondary-btn"
                      onClick={() => setSelectedMember(null)}
                    >
                      <PhoneCall size={15} aria-hidden="true" />
                      <span>
                        {selectedMember.contactLabel || 'Book Consultation'}
                      </span>
                    </Link>
                  )}

                  {!selectedMember.portfolioUrl &&
                    !selectedMember.contactPath &&
                    mainInstagram && (
                      <a
                        href={mainInstagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="secondary-btn"
                      >
                        <InstagramIcon size={15} />
                        <span>{mainInstagram.handle}</span>
                      </a>
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AboutPage;
