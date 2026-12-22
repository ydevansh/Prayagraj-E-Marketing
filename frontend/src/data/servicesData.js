import {
  Calendar,
  Film,
  Globe,
  Megaphone,
  Palette,
  PenTool,
  Rocket,
  Smartphone,
  TrendingUp,
  Wand2,
} from 'lucide-react';
import reelsMockup from '../assets/projects/reels-editing-mockup.svg';
import digitalAdsMockup from '../assets/projects/digital-marketing-mockup.jpg';
import websiteMockup from '../assets/projects/web-design-mockup.jpg';
import socialMediaMockup from '../assets/projects/social-campaign-mockup.jpg';
import brandingMockup from '../assets/projects/branding-mockup.jpg';

// Core 10 digital marketing services for Prayagraj E-Marketing.
export const coreServices = [
  {
    id: 'meta-ads',
    slug: 'meta-ads',
    title: 'Meta Ads',
    shortTag: 'Paid Social Campaigns',
    image: digitalAdsMockup,
    shortDescription:
      'Facebook Ads, Instagram Ads, paid campaigns and lead generation.',
    fullDescription:
      'Reach local buyers and high-intent audiences directly inside Instagram and Facebook feeds, Stories, and Reels. We structure full-funnel Meta Ad campaigns designed to convert views into direct enquiries, WhatsApp messages, and leads.',
    icon: Megaphone,
    accent: 'blue',
    benefits: [
      'Facebook & Instagram Ads',
      'Lead Generation Campaigns',
      'Local Audience Geo-Targeting',
      'Ad Creative & Copy Optimization',
    ],
    deliverables: [
      'Campaign structure across awareness, traffic, and lead generation',
      'Custom audience segmentation by location, interests, and intent',
      'Scroll-stopping ad copy paired with high-impact creatives',
      'Lead form / WhatsApp routing and ongoing budget monitoring',
    ],
    idealFor:
      'Restaurants, coaching institutes, clinics, real estate teams, salons, and local retail brands.',
  },
  {
    id: 'social-media-management',
    slug: 'social-media-management',
    title: 'Social Media Management',
    shortTag: 'Account Handling',
    image: socialMediaMockup,
    shortDescription:
      'Complete social media account management, posting, scheduling and account maintenance.',
    fullDescription:
      'Keep your brand active, polished, and consistent without spending hours every week managing accounts. We handle content scheduling, profile maintenance, visual consistency, and regular posting across your business social channels.',
    icon: Calendar,
    accent: 'purple',
    benefits: [
      'Complete Account Management',
      'Consistent Posting & Scheduling',
      'Profile & Highlights Maintenance',
      'Monthly Content Calendar',
    ],
    deliverables: [
      'Structured monthly posting schedule mapped to key business offers',
      'Cohesive grid layout, highlight covers, and optimized bios',
      'Caption writing and relevant regional hashtag organization',
      'Reliable account upkeep so your brand stays active and responsive',
    ],
    idealFor:
      'Busy business owners, cafes, boutiques, hotels, and startups looking for consistent presence.',
  },
  {
    id: 'ugc-video-creation',
    slug: 'ugc-video-creation',
    title: 'UGC Video Creation',
    shortTag: 'Creator-Style Videos',
    image: reelsMockup,
    shortDescription:
      'Engaging user-generated-content style promotional videos for brands and businesses.',
    fullDescription:
      'Modern audiences trust authentic, human-first storytelling far more than stiff corporate ads. We craft relatable UGC-style promotional videos tailored for Reels, product demonstrations, and paid social campaigns.',
    icon: Smartphone,
    accent: 'warm',
    benefits: [
      'Authentic UGC Video Concepts',
      'Product Showcase Storytelling',
      'Relatable Hook-Driven Scripts',
      'Ad & Reel Ready Vertical Cuts',
    ],
    deliverables: [
      'Hook-first scripting tailored to buyer objections and benefits',
      'Natural product demo and review-style vertical video edits',
      'Clear call-to-action end frames built for social engagement',
      'Multiple hook variations ready for Meta Ads testing',
    ],
    idealFor:
      'Skincare brands, cafes, retail stores, D2C startups, and consumer service businesses.',
  },
  {
    id: 'graphic-design',
    slug: 'graphic-design',
    title: 'Graphic Design',
    shortTag: 'Creatives & Branding',
    image: brandingMockup,
    shortDescription:
      'Professional posters, banners, advertisements and social media creatives.',
    fullDescription:
      'Make every promotion look sharp and trustworthy. We design bespoke posters, digital and print banners, festival announcements, ad creatives, and cohesive social media graphics aligned with your brand identity.',
    icon: Palette,
    accent: 'rose',
    benefits: [
      'Promotional Business Posters',
      'Digital & Print Banners',
      'Paid Advertisement Creatives',
      'Social Media Carousel Designs',
    ],
    deliverables: [
      'High-resolution promotional posters, flyers, and offer banners',
      'Ad-ready static and carousel creatives for Instagram & Facebook',
      'Consistent typography, brand colors, and visual hierarchy',
      'Print-ready and web-optimized asset exports',
    ],
    idealFor:
      'Shops, coaching institutes, restaurants, event organizers, and emerging brands.',
  },
  {
    id: 'video-editing',
    slug: 'video-editing',
    title: 'Video Editing',
    shortTag: 'Reels & Promo Edits',
    image: reelsMockup,
    shortDescription:
      'Professional reels editing, promotional videos, transitions and video enhancements.',
    fullDescription:
      'Transform raw clips into crisp, high-retention videos that capture viewer attention within the first three seconds. We edit Instagram Reels, promotional brand videos, smooth transitions, motion captions, and clean visual enhancements.',
    icon: Film,
    accent: 'warm',
    benefits: [
      'Professional Reels Editing',
      'Promotional Business Videos',
      'Smooth Transitions & Pacing',
      'Motion Captions & Enhancements',
    ],
    deliverables: [
      'Tight, retention-focused edits with beat-synced audio and pacing',
      'Clean color enhancement, stabilization, and visual polish',
      'Dynamic subtitles and branded callout animations',
      'Vertical 9:16 and widescreen 16:9 exports for multi-platform use',
    ],
    idealFor:
      'Businesses, creators, coaches, clinics, and hospitality brands sharing video online.',
  },
  {
    id: 'professional-ai-reels',
    slug: 'professional-ai-reels',
    title: 'Professional AI Reels',
    shortTag: 'AI-Assisted Video',
    image: reelsMockup,
    shortDescription:
      'AI-powered promotional reels, creative video generation and AI-assisted content.',
    fullDescription:
      'Unlock next-generation visual storytelling without complex studio shoots. We combine AI-assisted visual generation, creative scripting, voiceovers, and crisp editing to produce standout promotional Reels at speed.',
    icon: Wand2,
    accent: 'purple',
    benefits: [
      'AI-Powered Promotional Reels',
      'Creative AI Visual Generation',
      'AI-Assisted Voiceovers & Hooks',
      'Fast Multi-Concept Ad Reels',
    ],
    deliverables: [
      'Concept-to-reel production blending AI visuals and brand overlays',
      'Engaging scriptwriting, AI voice styling, and motion captions',
      'Creative product and concept showcases without heavy shoot costs',
      'Platform-ready exports optimized for Instagram Reels and Ads',
    ],
    idealFor:
      'Startups, tech brands, digital campaigns, and businesses seeking standout creative formats.',
  },
  {
    id: 'social-media-marketing',
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortTag: 'Audience & Brand Growth',
    image: socialMediaMockup,
    shortDescription:
      'Social media promotion, brand awareness, audience engagement and marketing strategies.',
    fullDescription:
      'Turn social platforms into active growth engines for your business. We craft tailored promotion strategies focused on local brand awareness, audience engagement, seasonal offers, and consistent customer trust.',
    icon: TrendingUp,
    accent: 'indigo',
    benefits: [
      'Strategic Social Promotion',
      'Brand Awareness Campaigns',
      'Audience Engagement Tactics',
      'Platform Growth Roadmaps',
    ],
    deliverables: [
      'Target audience and competitor positioning review',
      'Campaign themes aligned with launches, festivals, and offers',
      'Engagement-driven content mix across Reels, Stories, and posts',
      'Actionable review of reach, engagement, and enquiry flow',
    ],
    idealFor:
      'Growing local brands, hospitality venues, salons, educational centers, and startups.',
  },
  {
    id: 'web-development',
    slug: 'web-development',
    title: 'Web Development',
    shortTag: 'Websites & E-Commerce',
    image: websiteMockup,
    shortDescription:
      'Professional business websites, landing pages, portfolio websites and e-commerce websites.',
    fullDescription:
      'Establish credibility and capture enquiries 24/7 with a fast, responsive modern website. From business sites and personal portfolios to dedicated ad landing pages and e-commerce stores, we build web experiences engineered to convert.',
    icon: Globe,
    accent: 'blue',
    benefits: [
      'Business & Portfolio Websites',
      'High-Converting Landing Pages',
      'E-Commerce Store Websites',
      'Mobile-Responsive Modern UI',
    ],
    deliverables: [
      'Custom responsive design tailored to mobile, tablet, and desktop',
      'Clear service pages, inquiry forms, and WhatsApp integration',
      'Fast frontend performance and clean semantic SEO setup',
      'Scalable codebase ready for future features and backend APIs',
    ],
    idealFor:
      'Startups, clinics, hotels, agencies, retail stores, and businesses scaling online.',
  },
  {
    id: 'content-marketing',
    slug: 'content-marketing',
    title: 'Content Marketing',
    shortTag: 'Strategy & Storytelling',
    image: brandingMockup,
    shortDescription:
      'Content creation, content planning, promotional content and marketing strategies.',
    fullDescription:
      'Great marketing starts with clear, compelling messaging. We plan and craft structured content calendars, promotional copy, educational carousels, and brand narratives that educate customers and inspire action.',
    icon: PenTool,
    accent: 'rose',
    benefits: [
      'Strategic Content Planning',
      'Promotional & Brand Copy',
      'Educational Content Pillars',
      'Multi-Channel Messaging',
    ],
    deliverables: [
      'Audience-aligned content pillars tailored to buyer questions',
      'Structured campaign copy for Reels, posts, ads, and landing pages',
      'Seasonal & festival promotional content calendars',
      'Clear tone-of-voice consistency across every customer touchpoint',
    ],
    idealFor:
      'Coaching centers, healthcare brands, B2B teams, and service providers building authority.',
  },
  {
    id: 'digital-marketing-services',
    slug: 'digital-marketing-services',
    title: 'Digital Marketing Services',
    shortTag: 'Custom Growth Solutions',
    image: digitalAdsMockup,
    shortDescription:
      'Customized digital marketing solutions for businesses.',
    fullDescription:
      'Need a complete digital partner rather than isolated deliverables? We combine Meta Ads, Google visibility, Reels production, social media management, graphic design, and web development into a cohesive roadmap built around your business goals.',
    icon: Rocket,
    accent: 'indigo',
    benefits: [
      'Customized Growth Roadmaps',
      'Integrated Ads, Content & Web',
      'Flexible Multi-Service Scope',
      'Ongoing Strategy & Support',
    ],
    deliverables: [
      'Discovery audit of your current brand, website, and social presence',
      'Tailored combination of video, design, ads, and web deliverables',
      'Unified brand voice across organic and paid channels',
      'Clear communication and ongoing consultation as your business grows',
    ],
    idealFor:
      'Businesses seeking a single dedicated agency to manage and scale their online presence.',
  },
];
