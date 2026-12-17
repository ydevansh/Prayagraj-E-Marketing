// Central site configuration for Prayagraj E-Marketing.
// Replace contact and social placeholders with real business details before launch.

export const siteConfig = {
  brand: {
    name: 'Prayagraj E-Marketing',
    nameLead: 'Prayagraj',
    nameAccent: 'E-Marketing',
    tagline:
      'Digital Marketing Agency helping businesses grow through Reels & Video Editing, Digital Ads, Websites, Social Media, and Branding.',
  },
  contact: {
    // Placeholder values — replace with verified agency details
    email: 'email@example.com',
    phone: '+91 00000 00000',
    location: 'Prayagraj, Uttar Pradesh',
    whatsappPlaceholder: true,
  },
  socials: [
    {
      id: 'facebook',
      label: 'Facebook',
      url: '#',
      isPlaceholder: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: '#',
      isPlaceholder: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: '#',
      isPlaceholder: true,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: '#',
      isPlaceholder: true,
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
};
