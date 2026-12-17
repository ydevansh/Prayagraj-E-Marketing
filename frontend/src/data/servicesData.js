import {
  Globe,
  Megaphone,
  Palette,
  Share2,
  Video,
} from 'lucide-react';
import reelsMockup from '../assets/projects/reels-editing-mockup.svg';
import digitalAdsMockup from '../assets/projects/digital-marketing-mockup.jpg';
import websiteMockup from '../assets/projects/web-design-mockup.jpg';
import socialMediaMockup from '../assets/projects/social-campaign-mockup.jpg';
import brandingMockup from '../assets/projects/branding-mockup.jpg';

// Core digital marketing service catalog for Prayagraj E-Marketing.
export const coreServices = [
  {
    id: 'video-editing',
    slug: 'video-editing',
    title: 'Reels & Video Editing',
    shortTag: 'Short-Form Video',
    image: reelsMockup,
    shortDescription:
      'Turn your ideas into engaging videos that capture attention and promote your business.',
    fullDescription:
      'Short-form video is the fastest way for businesses to build reach and trust online. We transform raw footage and concepts into high-retention Instagram Reels, promotional brand videos, product highlights, and advertisement clips designed to stop the scroll.',
    icon: Video,
    accent: 'warm',
    benefits: [
      'Instagram Reels Editing',
      'Promotional Videos',
      'Product Videos',
      'Business Advertisement Videos',
      'Short-form Video Content',
    ],
    deliverables: [
      'Hook-driven short-form cuts optimized for viewer retention',
      'Beat-synced sound design, smooth transitions, and animated captions',
      'Branded intro/outro frames and clear enquiry call-to-action cards',
      'Ready-to-publish exports formatted for Instagram Reels, Ads, and Shorts',
    ],
    idealFor:
      'Restaurants, cafes, salons, retail stores, coaching institutes, clinics, and growing brands.',
  },
  {
    id: 'digital-advertising',
    slug: 'digital-advertising',
    title: 'Digital Advertising',
    shortTag: 'Meta & Google Ads',
    image: digitalAdsMockup,
    shortDescription:
      'Reach the right audience and promote your business through strategic advertising campaigns.',
    fullDescription:
      'Connect with customers actively looking for your products or services. We plan, launch, and optimize Instagram Ads, Facebook Ads, and Google Ads focused on generating genuine enquiries, calls, and WhatsApp leads for your business.',
    icon: Megaphone,
    accent: 'blue',
    benefits: [
      'Instagram Ads',
      'Facebook Ads',
      'Google Ads',
      'Lead Generation Campaigns',
      'Ad Campaign Management',
    ],
    deliverables: [
      'Campaign strategy, objective setup, and audience segmentation',
      'Local geo-targeted ad sets across Prayagraj and target regions',
      'Conversion-focused ad copy paired with custom creative hooks',
      'Lead form / WhatsApp routing and regular campaign optimization',
    ],
    idealFor:
      'Coaching institutes, healthcare clinics, real estate teams, hotels, and local service businesses.',
  },
  {
    id: 'website-development',
    slug: 'website-development',
    title: 'Website Development',
    shortTag: 'Web & E-Commerce',
    image: websiteMockup,
    shortDescription:
      'Build a professional online presence with modern, responsive and user-friendly websites.',
    fullDescription:
      'Give visitors confidence the moment they find your business online. We design and develop fast, mobile-friendly business websites, portfolio sites, dedicated ad landing pages, and e-commerce storefronts tailored to convert visitors into leads.',
    icon: Globe,
    accent: 'indigo',
    benefits: [
      'Business Websites',
      'Portfolio Websites',
      'Landing Pages',
      'E-commerce Websites',
      'Responsive Web Design',
    ],
    deliverables: [
      'Custom responsive layouts tailored to desktop, tablet, and mobile',
      'Clean brand typography, royal-blue & gradient visual hierarchy',
      'Integrated consultation forms and WhatsApp enquiry touchpoints',
      'Fast frontend architecture with SEO-friendly structure',
    ],
    idealFor:
      'Startups, agencies, clinics, hotels, retail brands, and local businesses building credibility online.',
  },
  {
    id: 'social-media-management',
    slug: 'social-media-management',
    title: 'Social Media Management & Design',
    shortTag: 'Content & Growth',
    image: socialMediaMockup,
    shortDescription:
      'Make your brand look professional and consistent across social media platforms.',
    fullDescription:
      'Consistency builds brand recall. From eye-catching Instagram post designs, promotional banners, and structured monthly content calendars to ongoing page management, we keep your social channels active, cohesive, and aligned with your promotions.',
    icon: Share2,
    accent: 'purple',
    benefits: [
      'Instagram Post Design',
      'Social Media Creatives',
      'Promotional Banners',
      'Content Planning',
      'Social Media Management',
    ],
    deliverables: [
      'Monthly content planning calendar aligned with offers and seasons',
      'Branded feed graphics, carousels, and story templates',
      'Promotional banners for launches, discounts, and announcements',
      'Consistent publishing workflow and profile optimization',
    ],
    idealFor:
      'Cafes, fashion & retail stores, salons, startups, and local brands staying active online.',
  },
  {
    id: 'branding-design',
    slug: 'branding-design',
    title: 'Branding & Graphic Design',
    shortTag: 'Identity & Print/Digital',
    image: brandingMockup,
    shortDescription:
      'Create a recognizable brand identity with professional visual designs.',
    fullDescription:
      'Stand out in a crowded market with a memorable visual identity. We design bespoke logos, cohesive color and typography systems, business posters, promotional graphics, and marketing creatives built for both digital campaigns and offline print.',
    icon: Palette,
    accent: 'rose',
    benefits: [
      'Logo Design',
      'Brand Identity',
      'Business Posters',
      'Marketing Creatives',
      'Promotional Graphics',
    ],
    deliverables: [
      'Primary logo and adaptable icon marks for web and social profiles',
      'Unified color palette, font pairings, and brand style guidelines',
      'High-impact promotional posters, flyers, and campaign banners',
      'Reusable marketing graphic templates for consistent promotion',
    ],
    idealFor:
      'New startups launching their brand identity and businesses refreshing their visual presence.',
  },
];
