import reelsMockup from '../assets/projects/reels-editing-mockup.svg';
import webDesignMockup from '../assets/projects/web-design-mockup.jpg';
import socialCampaignMockup from '../assets/projects/social-campaign-mockup.jpg';
import brandingMockup from '../assets/projects/branding-mockup.jpg';
import digitalMarketingMockup from '../assets/projects/digital-marketing-mockup.jpg';

export const portfolioCategories = [
  'All',
  'Reels & Video',
  'Digital Ads',
  'Websites',
  'Social Media',
  'Branding',
];

// Clearly labeled demonstration agency projects until live client work is published.
export const sampleProjects = [
  {
    id: 'proj-reels-01',
    slug: 'urban-bistro-reels-campaign',
    demoLabel: 'Sample Work • Demo',
    category: 'Reels & Video',
    clientName: 'Urban Bistro Concept',
    industry: 'Hospitality & Dining',
    primaryFocus: 'Reels & Promotional Video Editing',
    image: reelsMockup,
    services: ['Reels Editing', 'Promotional Video', 'Motion Captions'],
    solutions: ['9:16 Vertical Cut', 'Hook Pacing', 'Color Grading', 'Ad Cutdowns'],
    description:
      'Sample short-form video concept demonstrating dynamic pacing, animated captions, and hook-driven edits crafted to showcase seasonal dishes and offers.',
    challenge:
      'Static food photos often blend into crowded social feeds without sparking enough curiosity to drive table reservations or direct messages.',
    approach:
      'Structured a 15-to-25 second vertical reel storyboard opening with high-energy dish reveals, clean typography captions, and a clear offer call-to-action.',
    deliverables: [
      'Vertical 9:16 Instagram Reel edit with rhythmic sound sync',
      'Animated promotional price/offer callout overlays',
      'Short 10-second ad cutdown optimized for Instagram Story & Feed Ads',
    ],
  },
  {
    id: 'proj-web-02',
    slug: 'aarav-tech-web-experience',
    demoLabel: 'Sample Work • Demo',
    clientName: 'Aarav Tech Solutions',
    industry: 'B2B Technology & Consulting',
    primaryFocus: 'Website Design & Conversion UI',
    image: webDesignMockup,
    services: ['Website Development', 'UI/UX Design', 'Lead Funnel'],
    solutions: ['React & Vite', 'Responsive UI', 'SEO Architecture', 'Contact Forms'],
    description:
      'Sample agency concept demonstrating how a modern service brand can replace an outdated site with clear service pages and high-converting enquiry flows.',
    challenge:
      'Growing service businesses lose qualified prospects when their site looks dated, breaks on mobile, or lacks clear consultation call-to-actions.',
    approach:
      'Designed an editorial web experience prioritizing crisp hierarchy, fast mobile layout, clear service overviews, and friction-free quote requests.',
    deliverables: [
      'Responsive business website layout across desktop, tablet, and mobile',
      'Dedicated service detail pages with clear enquiry touchpoints',
      'Clean semantic HTML and speed-optimized production bundle',
    ],
  },
  {
    id: 'proj-social-03',
    slug: 'veda-botanicals-social-campaign',
    demoLabel: 'Sample Work • Demo',
    clientName: 'Veda Botanicals Studio',
    industry: 'Skincare & Lifestyle Retail',
    primaryFocus: 'Social Media & Ad Creatives',
    image: socialCampaignMockup,
    services: ['Social Media Design', 'Content Planning', 'Campaign Creatives'],
    solutions: ['Instagram Grid', 'Carousel Posts', 'Story Templates', 'Ad Graphics'],
    description:
      'Sample social media showcase illustrating cohesive visual storytelling, carousel product highlights, and offer creatives tailored for consumer brands.',
    challenge:
      'Inconsistent post styles and ad-hoc promotions make a brand look unpolished and reduce audience trust on Instagram and Facebook.',
    approach:
      'Established a unified visual grid system combining clean product spotlights, educational carousels, and ready-to-launch promotional story kits.',
    deliverables: [
      'Cohesive multi-format social template system for Instagram & Facebook',
      'Monthly content planner balancing trust-building and promotional posts',
      'Paid campaign creative variations formatted for Feed and Stories',
    ],
  },
  {
    id: 'proj-brand-04',
    slug: 'kashi-craft-brand-identity',
    demoLabel: 'Sample Work • Demo',
    clientName: 'Kashi Craft Roasters',
    industry: 'Specialty Retail & Consumer Goods',
    primaryFocus: 'Branding & Graphic Design',
    image: brandingMockup,
    services: ['Logo Design', 'Brand Identity', 'Marketing Graphics'],
    solutions: ['Vector Emblem', 'Color Palette', 'Packaging Mockups', 'Brand Guide'],
    description:
      'Sample branding showcase demonstrating how a distinctive logo system, color palette, and packaging aesthetic helps brands stand out online and offline.',
    challenge:
      'Without clear visual guidelines, startups appear fragmented across social avatars, print banners, and product packaging.',
    approach:
      'Developed an adaptable emblem paired with modern typography, balanced color tokens, and cohesive stationery and promotional graphic templates.',
    deliverables: [
      'Scalable primary and icon-only logo marks for digital and print',
      'Defined brand color system and typography specifications',
      'Promotional poster, packaging, and stationery visual mockups',
    ],
  },
  {
    id: 'proj-ads-05',
    slug: 'narmada-care-digital-ads',
    demoLabel: 'Sample Work • Demo',
    clientName: 'Narmada Care Diagnostics',
    industry: 'Healthcare & Wellness',
    primaryFocus: 'Digital Advertising & Growth',
    image: digitalMarketingMockup,
    services: ['Google Ads', 'Meta Lead Ads', 'Landing Page'],
    solutions: ['Audience Targeting', 'Search Campaigns', 'Conversion Tracking', 'Analytics'],
    description:
      'Sample digital advertising showcase illustrating structured Google Search & Meta Ad funnels paired with focused enquiry landing pages.',
    challenge:
      'Local healthcare and specialty businesses often miss high-intent online searches when relying solely on offline referrals.',
    approach:
      'Structured geo-targeted search and social ad groups routed to a fast, clear consultation page with WhatsApp and callback enquiry options.',
    deliverables: [
      'Location-targeted Google & Meta ad campaign structure',
      'Dedicated conversion landing page with direct enquiry triggers',
      'Transparent lead-tracking setup for ongoing campaign refinement',
    ],
  },
];
