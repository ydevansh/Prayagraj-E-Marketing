import founderReelMakerPhoto from '../assets/team/founder-reel-maker.jpg';
import cofounderWebDevPhoto from '../assets/team/cofounder-web-developer.jpg';
import cofounderConsultantPhoto from '../assets/team/cofounder-consultant.jpg';

// Real team leadership and core studio focus areas for Prayagraj E-Marketing.
// Update `name` or append new members here as the team grows.
export const teamMembers = [
  {
    id: 'founder-reel-maker',
    name: 'Founder & Reel Maker',
    role: 'Creative & Reels Production',
    image: founderReelMakerPhoto,
    imageAlt: 'Founder and Reel Maker at Prayagraj E-Marketing',
    imagePosition: 'center 20%',
    fullBio:
      'Leads creative direction and short-form video production at Prayagraj E-Marketing, helping businesses stand out across Instagram Reels, product showcases, and high-engagement video campaigns.',
    specialties: ['Reels Editing', 'Video Production', 'UGC Ads', 'Creative Direction'],
    highlights: [
      'Hook-driven scripting, shoot planning & crisp Reels editing',
      'Product advertisement & UGC-style promotional videos',
      'Visual storytelling tailored for local Prayagraj audiences',
    ],
  },
  {
    id: 'cofounder-web-developer',
    name: 'Devansh Yadav',
    role: 'Co-Founder & Web Developer',
    image: cofounderWebDevPhoto,
    imageAlt:
      'Devansh Yadav — Co-Founder and Web Developer at Prayagraj E-Marketing',
    imagePosition: 'center 15%',
    fullBio:
      'Architects modern React, MERN stack, and custom business websites for Prayagraj E-Marketing clients—combining clean UI, mobile responsiveness, fast loading, and technical SEO.',
    specialties: ['React & MERN', 'Business Websites', 'Landing Pages', 'Technical SEO'],
    highlights: [
      'Responsive business websites, portfolio sites & landing pages',
      'Full-stack React, Node.js, Express & MongoDB development',
      'Technical SEO setup, performance tuning & cloud deployment',
    ],
    portfolioUrl: 'https://ydevansh.vercel.app/',
    portfolioLabel: 'View Portfolio',
  },
  {
    id: 'cofounder-consultant',
    name: 'Co-Founder & Consultant',
    role: 'Growth & Client Strategy',
    image: cofounderConsultantPhoto,
    imageAlt: 'Co-Founder and Consultant at Prayagraj E-Marketing',
    imagePosition: 'center 44%',
    fullBio:
      'Works directly with business owners in Prayagraj to understand customer goals, plan Meta Ads & content strategy, and recommend practical packages focused on genuine enquiries.',
    specialties: ['Client Strategy', 'Meta Ads Planning', 'Lead Generation', 'Business Consulting'],
    highlights: [
      'One-on-one client discovery & tailored digital growth roadmaps',
      'Facebook & Instagram Ads campaign structure for enquiries',
      'Custom package planning for restaurants, coaching, clinics & retail',
    ],
    contactPath: '/contact?intent=consultation',
    contactLabel: 'Book Consultation',
  },
];

export const agencyPillars = [
  {
    id: 'video-studio',
    title: 'Reels, Video & AI Content Studio',
    description:
      'Attention-grabbing short-form Reels, product showcase ads, UGC storytelling, and AI-enhanced visual production.',
  },
  {
    id: 'ads-social',
    title: 'Meta Ads & Social Media Growth',
    description:
      'Targeted Facebook & Instagram ad campaigns, consistent page management, and monthly content planning built for enquiries.',
  },
  {
    id: 'web-brand',
    title: 'Websites & Brand Identity',
    description:
      'Responsive business websites, landing pages, brand identities, posters, and high-converting digital creatives.',
  },
];
