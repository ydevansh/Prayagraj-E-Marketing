import webDesignMockup from '../assets/projects/web-design-mockup.jpg';
import socialCampaignMockup from '../assets/projects/social-campaign-mockup.jpg';
import brandingMockup from '../assets/projects/branding-mockup.jpg';
import digitalMarketingMockup from '../assets/projects/digital-marketing-mockup.jpg';

// Clearly labeled demonstration agency projects until verified client case studies are published.
export const sampleProjects = [
  {
    id: 'proj-web-01',
    slug: 'aarav-tech-web-experience',
    demoLabel: 'Sample Concept • Demo',
    clientName: 'Aarav Tech Solutions',
    industry: 'B2B Technology & Consulting',
    primaryFocus: 'Website Design & Conversion UI',
    image: webDesignMockup,
    services: ['Website Redesign', 'UI/UX Design', 'Lead Funnel'],
    solutions: ['React & Vite', 'Responsive Grid', 'SEO Structure', 'Fast Hosting'],
    description:
      'Sample agency concept demonstrating how a modern B2B service brand can replace an outdated site with clear service pages and high-converting inquiry flows.',
    challenge:
      'Growing service businesses often lose qualified visitors when their website feels dated, loads slowly on mobile, or hides key service offerings behind unclear navigation.',
    approach:
      'Designed an editorial web architecture prioritizing clarity, scannable value propositions, fast page transitions, and friction-free quote request touchpoints across desktop and mobile.',
    deliverables: [
      'Responsive multi-page UI system built around brand typography and royal-blue accents',
      'Clear service architecture and structured inquiry call-to-actions',
      'On-page semantic heading hierarchy and technical performance baseline',
    ],
  },
  {
    id: 'proj-social-02',
    slug: 'veda-botanicals-social-campaign',
    demoLabel: 'Sample Concept • Demo',
    clientName: 'Veda Botanicals Studio',
    industry: 'Skincare & Lifestyle Retail',
    primaryFocus: 'Social Media & Paid Ads',
    image: socialCampaignMockup,
    services: ['Social Media Marketing', 'Ad Creatives', 'Content Calendar'],
    solutions: ['Meta Ads', 'Instagram Reels', 'Carousel Design', 'Audience Targeting'],
    description:
      'Sample campaign showcase illustrating cohesive visual storytelling, product launch reels, and targeted ad creatives tailored for lifestyle consumer brands.',
    challenge:
      'Inconsistent visual posts and broad ad targeting often lead to low engagement and wasted ad spend across social platforms.',
    approach:
      'Established a unified social grid aesthetic, paired short-form product education formats with clear promotional hooks, and organized campaigns by audience intent.',
    deliverables: [
      'Cohesive multi-format social template system for Instagram & Facebook',
      'Structured monthly content calendar balancing brand trust and product highlights',
      'Targeted paid campaign funnel segmented by awareness and retargeting stages',
    ],
  },
  {
    id: 'proj-brand-03',
    slug: 'kashi-craft-brand-identity',
    demoLabel: 'Sample Concept • Demo',
    clientName: 'Kashi Craft Roasters',
    industry: 'Specialty Food & Retail',
    primaryFocus: 'Brand Identity & Packaging',
    image: brandingMockup,
    services: ['Brand Identity', 'Logo System', 'Packaging Design'],
    solutions: ['Visual Guidelines', 'Typography Pairing', 'Print & Digital Assets'],
    description:
      'Sample branding showcase demonstrating how a distinctive visual identity, color palette, and packaging system helps emerging brands stand out online and offline.',
    challenge:
      'Without cohesive visual guidelines, businesses struggle to remain recognizable across social channels, packaging, and digital storefronts.',
    approach:
      'Crafted an adaptable emblem, paired refined modern typography with balanced color tokens, and built ready-to-use stationery and packaging mockups for consistent rollout.',
    deliverables: [
      'Primary and responsive emblem system for web, print, and social avatars',
      'Curated brand color system and typography hierarchy',
      'Packaging and stationery templates ready for digital and physical touchpoints',
    ],
  },
  {
    id: 'proj-growth-04',
    slug: 'narmada-care-digital-growth',
    demoLabel: 'Sample Concept • Demo',
    clientName: 'Narmada Care Diagnostics',
    industry: 'Healthcare & Wellness Services',
    primaryFocus: 'SEO & Digital Promotion',
    image: digitalMarketingMockup,
    services: ['Local SEO', 'Google Ads', 'Analytics Setup'],
    solutions: ['Technical SEO', 'Google Analytics 4', 'Search Campaigns', 'Landing Pages'],
    description:
      'Sample digital growth showcase illustrating structured search engine optimization, regional campaign landing pages, and transparent inquiry tracking.',
    challenge:
      'Service providers often rely solely on word-of-mouth and miss high-intent customers actively searching online for trusted expertise.',
    approach:
      'Combined clean service-focused landing pages with structured search optimization, local search visibility enhancements, and clear conversion tracking.',
    deliverables: [
      'Search-intent keyword structure and dedicated service landing page layout',
      'Local search profile optimization checklist and schema readiness',
      'Analytics event tracking framework for inquiry forms and call actions',
    ],
  },
];
