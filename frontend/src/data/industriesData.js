import {
  BedDouble,
  Briefcase,
  Building2,
  GraduationCap,
  HeartPulse,
  Rocket,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react';

// Target client industries Prayagraj E-Marketing helps grow through digital services.
export const targetIndustries = [
  {
    id: 'restaurants-cafes',
    name: 'Restaurants & Cafes',
    howWeHelp:
      'Mouth-watering food Reels, festival offer creatives, and geo-targeted Instagram Ads that drive footfall and table bookings.',
    recommendedServices: ['Reels Editing', 'Instagram Ads', 'Menu Posters'],
    icon: Utensils,
    tone: 'warm',
  },
  {
    id: 'coaching-institutes',
    name: 'Coaching Institutes',
    howWeHelp:
      'Student admission lead campaigns on Meta & Google, faculty highlight Reels, and fast admission enquiry landing pages.',
    recommendedServices: ['Lead Ads', 'Promo Videos', 'Landing Pages'],
    icon: GraduationCap,
    tone: 'blue',
  },
  {
    id: 'hotels',
    name: 'Hotels',
    howWeHelp:
      'Property walkthrough Reels, high-trust hospitality websites, and Google Search visibility to attract direct room & banquet bookings.',
    recommendedServices: ['Websites', 'Walkthrough Reels', 'Google Ads'],
    icon: BedDouble,
    tone: 'indigo',
  },
  {
    id: 'healthcare-clinics',
    name: 'Healthcare Clinics',
    howWeHelp:
      'Informative doctor Reels, clean clinic websites, and local search promotion that build patient confidence and appointment calls.',
    recommendedServices: ['Doctor Reels', 'Clinic Websites', 'Local Ads'],
    icon: HeartPulse,
    tone: 'rose',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    howWeHelp:
      'Site-tour video edits, project showcase landing pages, and targeted Meta lead forms to capture qualified buyer enquiries.',
    recommendedServices: ['Project Reels', 'Lead Funnels', 'Brochure Design'],
    icon: Building2,
    tone: 'blue',
  },
  {
    id: 'retail-shops',
    name: 'Retail Shops',
    howWeHelp:
      'Product showcase Reels, seasonal sale banners, and e-commerce or WhatsApp catalogue campaigns that boost store & online sales.',
    recommendedServices: ['Product Reels', 'E-Commerce', 'Sale Banners'],
    icon: ShoppingBag,
    tone: 'purple',
  },
  {
    id: 'salons',
    name: 'Salons',
    howWeHelp:
      'Transformation Reels, bridal package creatives, and local Instagram promotions designed to keep appointment slots full.',
    recommendedServices: ['Transformation Reels', 'Social Grid', 'Local Ads'],
    icon: Sparkles,
    tone: 'rose',
  },
  {
    id: 'startups',
    name: 'Startups',
    howWeHelp:
      'Complete brand identity, logo systems, custom web apps/websites, and launch ad campaigns to enter the market with authority.',
    recommendedServices: ['Brand Identity', 'Web Development', 'Launch Ads'],
    icon: Rocket,
    tone: 'indigo',
  },
  {
    id: 'other-local-businesses',
    name: 'Other Local Businesses',
    howWeHelp:
      'Custom digital promotion, graphics, video ads, and websites tailored for consultants, gyms, boutiques, and local service brands.',
    recommendedServices: ['Custom Strategy', 'Video Ads', 'Web Presence'],
    icon: Briefcase,
    tone: 'warm',
  },
];
