// Central site configuration for Prayagraj E-Marketing.
// Official business contact details and social channels used across the website.

const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Prayagraj E-Marketing, I am interested in your digital marketing services. Please share more details.';

export const siteConfig = {
  brand: {
    name: 'Prayagraj E-Marketing',
    nameLead: 'Prayagraj',
    nameAccent: 'E-Marketing',
    tagline:
      'Digital Marketing Agency helping businesses grow through Reels & Video Editing, Digital Ads, Websites, Social Media, and Branding.',
  },
  contact: {
    email: 'prayagrajemarketing@gmail.com',
    emailHref: 'mailto:prayagrajemarketing@gmail.com',
    phone: '+91 9214336868',
    phoneHref: 'tel:+919214336868',
    whatsappNumber: '+91 9214336868',
    whatsappBaseUrl: 'https://wa.me/919214336868',
    whatsappMessage: DEFAULT_WHATSAPP_MESSAGE,
    location: 'Prayagraj, Uttar Pradesh',
  },
  instagramAccounts: [
    {
      id: 'instagram-main',
      label: 'Main Instagram',
      handle: '@prayagrajemarketing',
      roleLabel: 'Main Business Account',
      url: 'https://www.instagram.com/prayagrajemarketing/',
    },
    {
      id: 'instagram-news',
      label: 'Prayagraj E-News Instagram',
      handle: '@prayajraj_e_news',
      roleLabel: 'Second Instagram Page',
      url: 'https://www.instagram.com/prayajraj_e_news/',
    },
  ],
  socials: [
    {
      id: 'whatsapp',
      label: 'WhatsApp Enquiry (+91 9214336868)',
      url: `https://wa.me/919214336868?text=${encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE)}`,
    },
    {
      id: 'instagram-main',
      label: 'Main Instagram (@prayagrajemarketing)',
      url: 'https://www.instagram.com/prayagrajemarketing/',
    },
    {
      id: 'instagram-news',
      label: 'Second Instagram (@prayajraj_e_news)',
      url: 'https://www.instagram.com/prayajraj_e_news/',
    },
  ],
  navLinks: [
    { label: 'Home', path: '/', end: true },
    { label: 'Services', path: '/services' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'About', path: '/about' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ],
  cta: {
    label: 'Get a Quote',
    path: '/contact',
  },
  whatsappCta: {
    label: 'WhatsApp Enquiry',
    shortLabel: 'WhatsApp',
  },
};

export function getWhatsAppEnquiryUrl(customMessage) {
  const message = customMessage || siteConfig.contact.whatsappMessage;
  return `${siteConfig.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
