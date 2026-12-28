import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall, Sparkles } from 'lucide-react';
import { getWhatsAppEnquiryUrl, siteConfig } from '../config/siteConfig';
import { WhatsAppIcon } from './SocialIcons';
import '../styles/CtaSection.css';

function CtaSection() {
  return (
    <section className="section cta-band" aria-labelledby="cta-heading">
      <div className="container">
        <div className="cta-band__card fadeIn">
          <div className="cta-band__glow cta-band__glow--one" aria-hidden="true" />
          <div className="cta-band__glow cta-band__glow--two" aria-hidden="true" />

          <div className="cta-band__content">
            <span className="cta-band__eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              <span>Ready to Scale Your Business?</span>
            </span>

            <h2 id="cta-heading" className="cta-band__title">
              Let&apos;s Build a Stronger Online Presence for Your Business
            </h2>

            <p className="cta-band__text">
              Whether you need high-performing Instagram Reels, Meta &amp; Google
              Ads, brand design, or a modern website, our team is ready to help
              you convert visitors into customers.
            </p>

            <div className="cta-band__actions">
              <a
                href={getWhatsAppEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-band__btn-primary"
              >
                <WhatsAppIcon size={17} />
                <span>{siteConfig.whatsappCta.label}</span>
              </a>

              <Link to="/contact" className="cta-band__btn-secondary">
                <PhoneCall size={17} aria-hidden="true" />
                <span>Get Free Consultation</span>
              </Link>

              <Link
                to="/contact?intent=quote"
                className="cta-band__btn-ghost"
              >
                <span>Request a Quote</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
