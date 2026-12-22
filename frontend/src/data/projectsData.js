import reelsMockup from '../assets/projects/reels-editing-mockup.svg';
import productAdVideoMockup from '../assets/projects/product-ad-video-mockup.svg';
import aiReelMockup from '../assets/projects/ai-reel-mockup.svg';
import socialCampaignMockup from '../assets/projects/social-campaign-mockup.jpg';
import coachingCreativeMockup from '../assets/projects/coaching-creative-mockup.svg';
import instagramCarouselMockup from '../assets/projects/instagram-carousel-mockup.svg';
import digitalMarketingMockup from '../assets/projects/digital-marketing-mockup.jpg';
import landingPageMockup from '../assets/projects/landing-page-mockup.svg';
import ecommerceWebsiteMockup from '../assets/projects/ecommerce-website-mockup.svg';
import webDesignMockup from '../assets/projects/web-design-mockup.jpg';
import brandingMockup from '../assets/projects/branding-mockup.jpg';
import promotionalPosterMockup from '../assets/projects/promotional-poster-mockup.svg';

export const portfolioCategories = [
  'All Projects',
  'Video Editing',
  'AI Reels',
  'Social Media Designs',
  'Meta Ads Creatives',
  'Website Development',
  'Branding & Graphics',
];

// Clearly marked sample/demo agency portfolio projects until verified client work is added.
export const sampleProjects = [
  {
    id: 'proj-01',
    slug: 'instagram-promotional-reel',
    demoLabel: 'Sample Demo',
    title: 'Instagram Promotional Reel',
    category: 'Video Editing',
    image: reelsMockup,
    shortDescription:
      'High-retention vertical Reel concept featuring fast hook cuts, beat-synced audio, and crisp motion captions for brand promotions.',
    fullDescription:
      'A demonstration short-form vertical video workflow built to show how local businesses can highlight seasonal offers and new arrivals within the first 3 seconds of an Instagram Reel.',
    servicesInvolved: [
      'Video Editing',
      'Hook Storyboarding',
      'Animated Captions',
      'Color & Audio Polish',
    ],
    creativeApproach:
      'Opened with a bold visual hook, paired quick lifestyle frames with clean typography overlays, and closed with a clear call-to-action end frame tailored for mobile viewing.',
    gallery: [
      {
        src: reelsMockup,
        caption: '9:16 Vertical Reel Preview & Timeline Cut',
      },
      {
        src: productAdVideoMockup,
        caption: 'Multi-Track Audio & Scene Sequencing Board',
      },
      {
        src: socialCampaignMockup,
        caption: 'Cross-Format Instagram Feed & Story Pairing',
      },
    ],
  },
  {
    id: 'proj-02',
    slug: 'product-advertisement-video',
    demoLabel: 'Sample Demo',
    title: 'Product Advertisement Video',
    category: 'Video Editing',
    image: productAdVideoMockup,
    shortDescription:
      'Studio-style promotional product showcase edit combining dynamic transitions, feature callouts, and ad-ready pacing.',
    fullDescription:
      'A sample commercial video concept designed to showcase physical or retail products across Instagram Ads, YouTube Shorts, and website hero embeds.',
    servicesInvolved: [
      'Video Editing',
      'Product Storyboarding',
      'Motion Graphics',
      'Ad Format Cutdowns',
    ],
    creativeApproach:
      'Structured crisp close-up product transitions with concise benefit callouts and rhythmic pacing so viewers immediately understand product value with or without sound.',
    gallery: [
      {
        src: productAdVideoMockup,
        caption: 'Main Product Commercial Stage & Storyboard',
      },
      {
        src: reelsMockup,
        caption: 'Vertical Ad Cutdown for Reels Placement',
      },
      {
        src: digitalMarketingMockup,
        caption: 'Campaign Ad Distribution & Placement Plan',
      },
    ],
  },
  {
    id: 'proj-03',
    slug: 'ai-generated-business-reel',
    demoLabel: 'Sample Demo',
    title: 'AI Generated Business Reel',
    category: 'AI Reels',
    image: aiReelMockup,
    shortDescription:
      'AI-powered promotional reel concept blending generative visuals, AI voiceover pacing, and branded motion graphics.',
    fullDescription:
      'A demonstration AI Reels production showcasing how startups and service brands can publish imaginative visual storytelling without expensive multi-day studio shoots.',
    servicesInvolved: [
      'Professional AI Reels',
      'Scriptwriting',
      'AI Visual Generation',
      'Sound & Caption Sync',
    ],
    creativeApproach:
      'Combined custom AI-generated concept scenes with cohesive brand colors, clean voiceover waveforms, and sharp text hooks for scroll-stopping social feeds.',
    gallery: [
      {
        src: aiReelMockup,
        caption: 'AI Prompt Studio & Vertical Reel Output',
      },
      {
        src: reelsMockup,
        caption: 'Final Timeline Refinement & Caption Layering',
      },
      {
        src: promotionalPosterMockup,
        caption: 'Companion Static Cover Thumbnail Concept',
      },
    ],
  },
  {
    id: 'proj-04',
    slug: 'restaurant-social-media-campaign',
    demoLabel: 'Sample Demo',
    title: 'Restaurant Social Media Campaign',
    category: 'Social Media Designs',
    image: socialCampaignMockup,
    shortDescription:
      'Cohesive dining and cafe social grid system designed to highlight signature dishes, seasonal specials, and family seating.',
    fullDescription:
      'A sample hospitality social media design system illustrating how restaurants and cafes can maintain an appetizing, uniform Instagram presence all month long.',
    servicesInvolved: [
      'Social Media Designs',
      'Content Planning',
      'Story Templates',
      'Menu Highlights',
    ],
    creativeApproach:
      'Paired warm editorial photography framing with clean promotional badges, structured weekly themes, and story templates built for quick offer updates.',
    gallery: [
      {
        src: socialCampaignMockup,
        caption: 'Mobile Social Feed Grid & Campaign Layout',
      },
      {
        src: instagramCarouselMockup,
        caption: 'Swipeable Dish & Offer Carousel Slides',
      },
      {
        src: promotionalPosterMockup,
        caption: 'Weekend Special Promotional Flyer Graphic',
      },
    ],
  },
  {
    id: 'proj-05',
    slug: 'coaching-institute-promotional-creative',
    demoLabel: 'Sample Demo',
    title: 'Coaching Institute Promotional Creative',
    category: 'Social Media Designs',
    image: coachingCreativeMockup,
    shortDescription:
      'Trust-building admission campaign creative system tailored for coaching batches, workshops, and scholarship announcements.',
    fullDescription:
      'A demonstration educational marketing graphic kit created to help coaching institutes communicate upcoming batches, courses, and enquiry details clearly across feeds and stories.',
    servicesInvolved: [
      'Social Media Designs',
      'Admission Creatives',
      'Story Banners',
      'Graphic Design',
    ],
    creativeApproach:
      'Used authoritative royal-blue backgrounds paired with high-contrast orange-pink highlights so batch dates and contact CTAs stay legible on small mobile screens.',
    gallery: [
      {
        src: coachingCreativeMockup,
        caption: 'Feed Post & Story Format Admission Creatives',
      },
      {
        src: landingPageMockup,
        caption: 'Matched Student Counselling Landing Page Concept',
      },
      {
        src: digitalMarketingMockup,
        caption: 'Local Geo-Targeted Campaign Funnel Visual',
      },
    ],
  },
  {
    id: 'proj-06',
    slug: 'instagram-carousel-design',
    demoLabel: 'Sample Demo',
    title: 'Instagram Carousel Design',
    category: 'Social Media Designs',
    image: instagramCarouselMockup,
    shortDescription:
      'Multi-slide educational and promotional carousel framework crafted to boost saves, shares, and brand credibility.',
    fullDescription:
      'A sample swipeable Instagram carousel layout built for service businesses and personal brands sharing step-by-step guides, tips, and offer breakdowns.',
    servicesInvolved: [
      'Instagram Carousel Design',
      'Visual Storytelling',
      'Content Marketing',
      'Brand Typography',
    ],
    creativeApproach:
      'Balanced bold hook typography on slide one with scannable mid-slides and a clean conversion prompt on the final slide.',
    gallery: [
      {
        src: instagramCarouselMockup,
        caption: '3-Slide Swipeable Carousel Storyboard',
      },
      {
        src: socialCampaignMockup,
        caption: 'Cohesive Profile Feed Integration',
      },
      {
        src: brandingMockup,
        caption: 'Typography & Brand Color Alignment',
      },
    ],
  },
  {
    id: 'proj-07',
    slug: 'facebook-instagram-ad-creative',
    demoLabel: 'Sample Demo',
    title: 'Facebook & Instagram Ad Creative',
    category: 'Meta Ads Creatives',
    image: digitalMarketingMockup,
    shortDescription:
      'Conversion-oriented Meta Ads creative suite and campaign layout built for lead generation and local brand reach.',
    fullDescription:
      'A sample paid advertising showcase demonstrating how visual ad creatives, clear offer hooks, and structured campaign monitoring work together for Meta Ads.',
    servicesInvolved: [
      'Meta Ads Creatives',
      'Ad Copywriting',
      'Audience Targeting Plan',
      'Lead Funnel Setup',
    ],
    creativeApproach:
      'Designed clean visual hooks tailored for cold and retargeting audiences, paired with clear value statements and direct enquiry call-to-actions.',
    gallery: [
      {
        src: digitalMarketingMockup,
        caption: 'Campaign Planning & Ad Creative Showcase',
      },
      {
        src: coachingCreativeMockup,
        caption: 'Feed & Story Ad Creative Variations',
      },
      {
        src: landingPageMockup,
        caption: 'Dedicated Ad Destination Landing Page',
      },
    ],
  },
  {
    id: 'proj-08',
    slug: 'business-landing-page',
    demoLabel: 'Sample Demo',
    title: 'Business Landing Page',
    category: 'Website Development',
    image: landingPageMockup,
    shortDescription:
      'Focused single-page conversion website pairing clear value messaging with an above-the-fold consultation lead form.',
    fullDescription:
      'A sample high-converting landing page architecture crafted for service providers running Google or Meta Ads who need visitors to submit enquiries effortlessly.',
    servicesInvolved: [
      'Web Development',
      'Landing Page UI/UX',
      'Lead Capture Form',
      'Mobile Responsiveness',
    ],
    creativeApproach:
      'Eliminated navigation clutter, anchored the hero with an unmistakable call-to-action, and positioned a crisp quote request card right beside the main headline.',
    gallery: [
      {
        src: landingPageMockup,
        caption: 'Conversion Hero & Lead Form Layout',
      },
      {
        src: webDesignMockup,
        caption: 'Desktop Laptop Preview Environment',
      },
      {
        src: digitalMarketingMockup,
        caption: 'Paid Traffic & Conversion Tracking Alignment',
      },
    ],
  },
  {
    id: 'proj-09',
    slug: 'ecommerce-website-design',
    demoLabel: 'Sample Demo',
    title: 'E-commerce Website Design',
    category: 'Website Development',
    image: ecommerceWebsiteMockup,
    shortDescription:
      'Clean online storefront design featuring promotional hero banners, organized product cards, and mobile-ready checkout flow.',
    fullDescription:
      'A sample e-commerce web design concept showing how retail shops and D2C brands can showcase collections online with crisp product discovery and clean visual hierarchy.',
    servicesInvolved: [
      'E-Commerce Web Design',
      'Product Grid UI',
      'Responsive Layout',
      'Conversion Optimization',
    ],
    creativeApproach:
      'Combined vibrant promotional banners with spacious product cards, intuitive category cues, and uncluttered mobile shopping navigation.',
    gallery: [
      {
        src: ecommerceWebsiteMockup,
        caption: 'Storefront Promo Banner & Product Grid UI',
      },
      {
        src: webDesignMockup,
        caption: 'Responsive Desktop & Mobile Store View',
      },
      {
        src: socialCampaignMockup,
        caption: 'Social Ad to Storefront Product Funnel',
      },
    ],
  },
  {
    id: 'proj-10',
    slug: 'professional-business-website',
    demoLabel: 'Sample Demo',
    title: 'Professional Business Website',
    category: 'Website Development',
    image: webDesignMockup,
    shortDescription:
      'Multi-section corporate and agency website concept engineered for authority, service clarity, and mobile performance.',
    fullDescription:
      'A sample full-featured business website layout illustrating how brands can present core services, trust pillars, and enquiry forms in a polished editorial design.',
    servicesInvolved: [
      'Website Development',
      'UI/UX Architecture',
      'SEO-Ready Structure',
      'Contact Integration',
    ],
    creativeApproach:
      'Built around generous white space, royal-blue and purple gradient accents, readable Inter typography, and clean multi-device responsiveness.',
    gallery: [
      {
        src: webDesignMockup,
        caption: 'Primary Agency & Business Web Mockup',
      },
      {
        src: landingPageMockup,
        caption: 'Service & Lead Capture Page Template',
      },
      {
        src: ecommerceWebsiteMockup,
        caption: 'Expandable Modular Component Architecture',
      },
    ],
  },
  {
    id: 'proj-11',
    slug: 'brand-identity-design',
    demoLabel: 'Sample Demo',
    title: 'Brand Identity Design',
    category: 'Branding & Graphics',
    image: brandingMockup,
    shortDescription:
      'Complete brand identity showcase featuring logo emblems, curated color palettes, stationery, and packaging presentation.',
    fullDescription:
      'A demonstration visual identity kit showing how startups and retail brands can unify their logo, packaging, print collateral, and digital presence.',
    servicesInvolved: [
      'Logo Design',
      'Brand Identity System',
      'Color & Font Guidelines',
      'Packaging Mockups',
    ],
    creativeApproach:
      'Developed clean geometric emblem marks supported by cohesive royal-blue and neutral color swatches so every touchpoint looks unmistakable.',
    gallery: [
      {
        src: brandingMockup,
        caption: 'Stationery, Packaging & Color Swatch Kit',
      },
      {
        src: promotionalPosterMockup,
        caption: 'Extended Print & Promotional Poster Language',
      },
      {
        src: webDesignMockup,
        caption: 'Digital Brand Translation on Web UI',
      },
    ],
  },
  {
    id: 'proj-12',
    slug: 'promotional-poster-design',
    demoLabel: 'Sample Demo',
    title: 'Promotional Poster Design',
    category: 'Branding & Graphics',
    image: promotionalPosterMockup,
    shortDescription:
      'High-impact print and digital promotional poster concepts designed for seasonal sales, launches, and local events.',
    fullDescription:
      'A sample graphic design showcase highlighting layered typography, gradient accents, and balanced visual hierarchy for business posters, flyers, and standees.',
    servicesInvolved: [
      'Graphic Design',
      'Promotional Posters',
      'Print & Digital Banners',
      'Offer Visuals',
    ],
    creativeApproach:
      'Anchored the eye on the primary headline and offer badge using energetic orange-pink-purple gradients balanced against crisp white layout margins.',
    gallery: [
      {
        src: promotionalPosterMockup,
        caption: 'Layered Print Flyer & Digital Poster Mockup',
      },
      {
        src: coachingCreativeMockup,
        caption: 'Social Feed & Story Poster Adaptation',
      },
      {
        src: brandingMockup,
        caption: 'Cohesive Print Brand Guidelines',
      },
    ],
  },
];
