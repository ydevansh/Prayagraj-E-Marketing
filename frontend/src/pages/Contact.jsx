import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { coreServices } from '../data/servicesData';
import { submitInquiry } from '../api/inquiryApi';
import '../styles/Contact.css';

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedName || !trimmedPhone) {
      setErrorMsg('Please enter your name and phone or WhatsApp number.');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const response = await submitInquiry({
        name: trimmedName,
        businessName: formData.businessName.trim(),
        phone: trimmedPhone,
        email: trimmedEmail,
        service: formData.service || 'General Consultation',
        message: formData.message.trim(),
        source: intent ? `website-${intent}` : 'website-contact-form',
      });

      setSubmitResult({
        name: trimmedName,
        message:
          response.message ||
          'Thank you! Your enquiry has been submitted successfully.',
        emailStatus: response.data?.emailStatus || 'sent',
      });
    } catch (error) {
      const serverMessage =
        error.response?.data?.message ||
        'Could not send your enquiry right now. Please make sure the backend server is running and try again.';
      setErrorMsg(serverMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappEntry = siteConfig.socials.find((s) => s.id === 'whatsapp');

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
            {submitResult ? (
              <div className="contact-page__success fadeIn" role="status">
                <span className="contact-page__success-icon" aria-hidden="true">
                  <CheckCircle2 size={28} />
                </span>
                <h2>
                  {submitResult.emailStatus === 'sent' ||
                  submitResult.emailStatus === 'queued'
                    ? 'Enquiry Submitted Successfully!'
                    : 'Enquiry Saved'}
                </h2>
                <p>
                  Thank you, <strong>{submitResult.name}</strong>.{' '}
                  {submitResult.message}
                </p>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => {
                    setSubmitResult(null);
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
                      placeholder="+91 00000 00000"
                      required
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
                </div>

                {errorMsg && (
                  <p className="contact-form__error" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="primary-btn contact-form__submit"
                  disabled={isSubmitting}
                >
                  <Send size={16} aria-hidden="true" />
                  <span>
                    {isSubmitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
                  </span>
                </button>
              </form>
            )}
          </div>

          <aside className="contact-page__aside">
            <div className="card contact-info-card">
              <h2 className="contact-info-card__title">Agency Contact Details</h2>
              <p className="contact-info-card__note">
                Placeholder details configured in{' '}
                <code>src/config/siteConfig.js</code>.
              </p>

              <ul className="contact-info-card__list">
                <li>
                  <span className="contact-info-card__icon">
                    <Mail size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <strong>Email</strong>
                    <span>{siteConfig.contact.email}</span>
                  </div>
                </li>
                <li>
                  <span className="contact-info-card__icon">
                    <Phone size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <strong>Phone</strong>
                    <span>{siteConfig.contact.phone}</span>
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
            </div>

            <div className="card contact-whatsapp-card">
              <div className="contact-whatsapp-card__head">
                <MessageCircle size={22} aria-hidden="true" />
                <h3>Prefer WhatsApp Enquiry?</h3>
              </div>
              <p>
                Configure your business WhatsApp number in{' '}
                <code>siteConfig.js</code> to launch direct chat enquiries from
                this button.
              </p>
              <a
                href={whatsappEntry?.url || '#'}
                onClick={(event) => {
                  if (
                    !whatsappEntry ||
                    whatsappEntry.isPlaceholder ||
                    whatsappEntry.url === '#'
                  ) {
                    event.preventDefault();
                    setFormData((prev) => ({
                      ...prev,
                      message:
                        prev.message ||
                        'Requesting a WhatsApp callback / enquiry.',
                    }));
                  }
                }}
                className="contact-whatsapp-card__btn"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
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
