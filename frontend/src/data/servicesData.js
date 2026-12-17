import {
  Globe,
  Megaphone,
  Palette,
  Share2,
  Video,
} from 'lucide-react';

// Core service catalog for Prayagraj E-Marketing. Add new entries here to expand offerings.
export const coreServices = [
  {
    id: 'reels-video-editing',
    slug: 'reels-video-editing',
    title: 'Reels & Video Editing',
    shortTag: 'Short-Form Video Production',
    shortDescription:
      'High-retention Instagram Reels, promotional clips, and crisp business ad videos tailored to stop the scroll.',
    fullDescription:
      'Short-form video is the fastest way for local brands and growing businesses to capture attention. We edit dynamic Instagram Reels, promotional brand stories, and product showcase videos with clean pacing, hooks, motion captions, and color polish.',
    icon: Video,
    accent: 'warm',
    benefits: [
      'Instagram Reels editing with hooks & pacing',
      'Promotional & business advertisement videos',
      'Product showcase videos & motion captions',
      'Platform-ready vertical & widescreen formats',
    ],
    deliverables: [
      'Hook-driven short-form cuts optimized for retention',
      'Beat-synced audio, transitions, and animated subtitles',
      'Branded intro/outro frames and call-to-action end cards',
      'Ready-to-post exports for Instagram, Facebook, and YouTube Shorts',
    ],
    idealFor:
      'Restaurants, salons, boutiques, coaching institutes, clinics, and brands launching new offers.',
  },
  {
    id: 'digital-advertising',
    slug: 'digital-advertising',
    title: 'Digital Advertising',
    shortTag: 'Meta & Google Paid Campaigns',
    shortDescription:
      'Targeted Instagram, Facebook, and Google Ad campaigns built to attract genuine enquiries and local leads.',
    fullDescription:
      'Turn attention into measurable business enquiries. We structure, launch, and optimize paid advertising across Instagram, Facebook, and Google Search so your offers reach the exact audience looking for your services.',
    icon: Megaphone,
    accent: 'blue',
    benefits: [
      'Instagram & Facebook paid ad campaigns',
      'Google Search & local discovery ads',
      'Precise location & audience targeting',
      'Ongoing campaign optimization & reporting',
    ],
    deliverables: [
      'Campaign objective & audience funnel architecture',
      'Scroll-stopping ad copy paired with custom creatives',
      'Conversion pixel and WhatsApp / lead form routing',
      'Weekly performance review and budget optimization',
    ],
    idealFor:
      'Coaching centers, real estate developers, healthcare clinics, hotels, and service providers seeking direct enquiries.',
  },
  {
    id: 'website-development',
    slug: 'website-development',
    title: 'Website Development',
    shortTag: 'Custom Business & E-Commerce Web',
    shortDescription:
      'Fast, mobile-friendly business websites, portfolio sites, landing pages, and e-commerce storefronts.',
    fullDescription:
      'Your website is your 24/7 digital storefront. We design and develop responsive, modern websites—from high-converting campaign landing pages and agency/business websites to custom portfolio and e-commerce platforms.',
    icon: Globe,
    accent: 'indigo',
    benefits: [
      'Modern business & portfolio websites',
      'High-converting ad landing pages',
      'E-commerce website development',
      'Responsive mobile-first UI & SEO structure',
    ],
    deliverables: [
      'Custom responsive design aligned with your brand colors',
      'Fast frontend performance & clean semantic SEO structure',
      'Integrated contact, quote, and WhatsApp enquiry flows',
      'Scalable MERN or modern web architecture ready for growth',
    ],
    idealFor:
      'Startups, clinics, hotels, agencies, retail stores, and established brands upgrading outdated websites.',
  },
  {
    id: 'social-media-management',
    slug: 'social-media-management',
    title: 'Social Media Management & Design',
    shortTag: 'Content Planning & Account Growth',
    shortDescription:
      'Consistent Instagram post designs, promotional banners, content calendars, and complete account handling.',
    fullDescription:
      'Build lasting trust with an active, visually consistent social presence. From strategic monthly content calendars and branded carousel graphics to regular posting and profile optimization, we manage your social channels end to end.',
    icon: Share2,
    accent: 'purple',
    benefits: [
      'Custom Instagram post & carousel designs',
      'Promotional & seasonal offer banners',
      'Monthly content planning & scheduling',
      'Consistent account management & bio setup',
    ],
    deliverables: [
      'Monthly content calendar mapped to festivals and offers',
      'Cohesive grid graphics, story templates, and highlights',
      'Caption writing with relevant local & industry hashtags',
      'Consistent publishing cadence to stay top-of-mind',
    ],
    idealFor:
      'Cafes, retail stores, salons, startups, and local businesses wanting an active, professional social presence.',
  },
  {
    id: 'branding-graphic-design',
    slug: 'branding-graphic-design',
    title: 'Branding & Graphic Design',
    shortTag: 'Visual Identity & Marketing Creatives',
    shortDescription:
      'Distinctive logos, cohesive brand identities, promotional posters, business banners, and ad creatives.',
    fullDescription:
      'Memorable design separates trusted brands from forgettable competitors. We craft distinct logos, cohesive visual identity guidelines, print-ready banners, promotional posters, and high-impact digital marketing creatives.',
    icon: Palette,
    accent: 'rose',
    benefits: [
      'Custom logo design & brand identity kits',
      'Promotional posters & festival creatives',
      'Business banners, flyers & standees',
      'Consistent colors, fonts & visual guidelines',
    ],
    deliverables: [
      'Primary logo variations in scalable vector and web formats',
      'Curated brand color palette and typography pairing guide',
      'Digital & print-ready promotional posters and banners',
      'Reusable templates for ongoing marketing announcements',
    ],
    idealFor:
      'New startups launching their brand and established businesses refreshing their market image.',
  },
];
