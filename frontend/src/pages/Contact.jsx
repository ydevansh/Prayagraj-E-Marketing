import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm, ValidationError } from '@formspree/react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { getWhatsAppEnquiryUrl, siteConfig } from '../config/siteConfig';
import { InstagramIcon, WhatsAppIcon } from '../components/SocialIcons';
import { coreServices } from '../data/servicesData';
import '../styles/Contact.css';

const FORMSPREE_FORM_ID =
  import.meta.env.VITE_FORMSPREE_ID?.trim() || 'xeaknakn';

function ContactContent({ initialService, initialIndustry, intent }) {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    service: initialService,
    message: initialIndustry
      ? `Looking for digital marketing support for our ${initialIndustry} business.`
      : '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  const [formspreeState, submitToFormspree, resetFormspree] =
    useForm(FORMSPREE_FORM_ID);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
    if (formspreeState.errors) resetFormspree();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedBusiness = formData.businessName.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedPhone) {
      setErrorMsg('Please enter your name and phone or WhatsApp number.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const selectedService = formData.service || 'General Consultation';
    const submissionData = {
      name: trimmedName,
      phone: trimmedPhone,
      service: selectedService,
      message:
        trimmedMessage || 'No additional project details provided.',
      source: intent ? `website-${intent}` : 'website-contact-form',
      _subject: `New Client Enquiry: ${selectedService} — ${trimmedName} | Prayagraj E-Marketing`,
    };

    if (trimmedBusiness) {
      submissionData.businessName = trimmedBusiness;
    }
    if (trimmedEmail) {
      submissionData.email = trimmedEmail;
    }

    setErrorMsg('');
    setSubmittedName(trimmedName);
    await submitToFormspree(submissionData);
  };

  const whatsappUrl = getWhatsAppEnquiryUrl();

  return (
    <section className="section contact-page" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-page__header text-center fadeIn">
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>
              {intent === 'quote'
                ? 'Request a Custom Quote'
                : 'Free Consultation & Enquiry'}
            </span>
          </span>
          <h1 id="contact-heading" className="section-heading">
            Let&apos;s Grow Your Business{' '}
            <span className="gradient-text">Together</span>
          </h1>
          <p className="contact-page__subtitle">
            Share your business goals for Reels editing, Instagram/Facebook/Google
            Ads, branding, or a custom website—and we&apos;ll prepare a clear
            proposal.
          </p>
        </div>

        <div className="contact-page__grid">
          <div className="card contact-page__form-card">
            {formspreeState.succeeded ? (
              <div className="contact-page__success fadeIn" role="status">
                <span className="contact-page__success-icon" aria-hidden="true">
                  <CheckCircle2 size={28} />
                </span>
                <h2>Enquiry Submitted Successfully!</h2>
                <p>
                  Thank you, <strong>{submittedName || formData.name}</strong>.
                  Your enquiry has been received by our team and we will get in
                  touch with you shortly.
                </p>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => {
                    resetFormspree();
                    setSubmittedName('');
                    setErrorMsg('');
                    setFormData({
                      name: '',
                      businessName: '',
                      phone: '',
                      email: '',
                      service: '',
                      message: '',
                    });
                  }}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="contact-name">Your Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={formspreeState.errors}
                      className="contact-form__field-error"
                    />
                  </div>

                  <div className="contact-form__field">
                    <label htmlFor="contact-business">Business / Brand Name</label>
                    <input
                      id="contact-business"
                      name="businessName"
                      type="text"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="Your shop, startup, or company"
                    />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="contact-phone">Phone / WhatsApp *</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone or WhatsApp number"
                      required
                    />
                    <ValidationError
                      prefix="Phone"
                      field="phone"
                      errors={formspreeState.errors}
                      className="contact-form__field-error"
                    />
                  </div>

                  <div className="contact-form__field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={formspreeState.errors}
                      className="contact-form__field-error"
                    />
                  </div>
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-service">
                    Service or Package Interested In
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a digital service or package</option>
                    {coreServices.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Reels Editing Package">
                      Reels Editing Package
                    </option>
                    <option value="Social Media Package">
                      Social Media Package
                    </option>
                    <option value="Website Development Package">
                      Website Development Package
                    </option>
                    <option value="Digital Advertising Package">
                      Digital Advertising Package
                    </option>
                    <option value="Custom Growth Retainer">
                      Custom Growth Retainer
                    </option>
                  </select>
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-message">
                    Tell Us About Your Project Goals
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share what you want to promote, target audience, or website requirements..."
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={formspreeState.errors}
                    className="contact-form__field-error"
                  />
                </div>

                {errorMsg && (
                  <p className="contact-form__error" role="alert">
                    {errorMsg}
                  </p>
                )}

                <ValidationError
                  errors={formspreeState.errors}
                  className="contact-form__error"
                  role="alert"
                />

                <button
                  type="submit"
                  className="primary-btn contact-form__submit"
                  disabled={formspreeState.submitting}
                >
                  <Send size={16} aria-hidden="true" />
                  <span>
                    {formspreeState.submitting
                      ? 'Sending Enquiry...'
                      : 'Submit Enquiry'}
                  </span>
                </button>
              </form>
            )}
          </div>

          <aside className="contact-page__aside">
            <div className="card contact-whatsapp-card">
              <div className="contact-whatsapp-card__head">
                <WhatsAppIcon size={22} />
                <h3>Primary WhatsApp Enquiry</h3>
              </div>
              <p>
                Get quick replies for Reels editing, Meta Ads, social media
                management, or website projects directly on WhatsApp (
                <strong>{siteConfig.contact.phone}</strong>).
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-whatsapp-card__btn"
              >
                <WhatsAppIcon size={18} />
                <span>{siteConfig.whatsappCta.label}</span>
              </a>
            </div>

            <div className="card contact-info-card">
              <h2 className="contact-info-card__title">Agency Contact Details</h2>
              <p className="contact-info-card__note">
                Reach out to {siteConfig.brand.name} directly via email,
                phone, or Instagram.
              </p>

              <ul className="contact-info-card__list">
                <li>
                  <span className="contact-info-card__icon">
                    <Mail size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <strong>Email</strong>
                    <a
                      href={siteConfig.contact.emailHref}
                      className="contact-info-card__link"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
                <li>
                  <span className="contact-info-card__icon">
                    <Phone size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <strong>Phone / WhatsApp</strong>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="contact-info-card__link"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </li>
                <li>
                  <span className="contact-info-card__icon">
                    <MapPin size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <strong>Location</strong>
                    <span>{siteConfig.contact.location}</span>
                  </div>
                </li>
              </ul>

              <div className="contact-info-card__socials">
                <span className="contact-info-card__socials-title">
                  Official Instagram Pages
                </span>
                <div className="contact-info-card__instagram-links">
                  {siteConfig.instagramAccounts.map((account) => (
                    <a
                      key={account.id}
                      href={account.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-info-card__instagram-item"
                    >
                      <InstagramIcon size={16} />
                      <span>
                        <strong>{account.handle}</strong>
                        <small>{account.roleLabel}</small>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [searchParams] = useSearchParams();
  const initialService =
    searchParams.get('service') || searchParams.get('package') || '';
  const initialIndustry = searchParams.get('industry') || '';
  const intent = searchParams.get('intent') || '';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ContactContent
      key={searchParams.toString()}
      initialService={initialService}
      initialIndustry={initialIndustry}
      intent={intent}
    />
  );
}

export default Contact;
