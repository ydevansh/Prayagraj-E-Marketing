import {
  BedDouble,
  Briefcase,
  Building2,
  Car,
  GraduationCap,
  HeartPulse,
  Laptop,
  Plane,
  ShoppingBag,
  Sparkles,
  Utensils,
  Wrench,
} from 'lucide-react';

// Demonstration business category dataset until live backend API is connected.
export const popularCategories = [
  {
    id: 'restaurants-cafes',
    slug: 'restaurants-cafes',
    name: 'Restaurants & Cafes',
    description:
      'Explore local dining spots, cozy cafes, bakeries, and family restaurants.',
    businessCount: '85+ Businesses',
    icon: Utensils,
    accent: 'warm',
  },
  {
    id: 'hotels-accommodation',
    slug: 'hotels-accommodation',
    name: 'Hotels & Accommodation',
    description:
      'Find comfortable hotels, guest houses, and verified stays across the city.',
    businessCount: '40+ Businesses',
    icon: BedDouble,
    accent: 'blue',
  },
  {
    id: 'education-coaching',
    slug: 'education-coaching',
    name: 'Education & Coaching',
    description:
      'Discover coaching institutes, schools, tutors, and skill training centers.',
    businessCount: '65+ Businesses',
    icon: GraduationCap,
    accent: 'indigo',
  },
  {
    id: 'healthcare-clinics',
    slug: 'healthcare-clinics',
    name: 'Healthcare & Clinics',
    description:
      'Connect with trusted clinics, hospitals, diagnostic labs, and pharmacies.',
    businessCount: '55+ Businesses',
    icon: HeartPulse,
    accent: 'rose',
  },
  {
    id: 'real-estate',
    slug: 'real-estate',
    name: 'Real Estate',
    description:
      'Browse property consultants, builders, home rentals, and commercial spaces.',
    businessCount: '35+ Businesses',
    icon: Building2,
    accent: 'blue',
  },
  {
    id: 'shopping-retail',
    slug: 'shopping-retail',
    name: 'Shopping & Retail',
    description:
      'Shop from popular local boutiques, electronics showrooms, and retail stores.',
    businessCount: '90+ Businesses',
    icon: ShoppingBag,
    accent: 'purple',
  },
  {
    id: 'beauty-wellness',
    slug: 'beauty-wellness',
    name: 'Beauty & Wellness',
    description:
      'Book salons, wellness spas, fitness centers, and personal care specialists.',
    businessCount: '48+ Businesses',
    icon: Sparkles,
    accent: 'rose',
  },
  {
    id: 'travel-tourism',
    slug: 'travel-tourism',
    name: 'Travel & Tourism',
    description:
      'Plan trips with reliable tour operators, cab rentals, and travel agencies.',
    businessCount: '30+ Businesses',
    icon: Plane,
    accent: 'indigo',
  },
  {
    id: 'automotive-services',
    slug: 'automotive-services',
    name: 'Automotive Services',
    description:
      'Locate car and bike repair workshops, detailing studios, and spare parts.',
    businessCount: '42+ Businesses',
    icon: Car,
    accent: 'warm',
  },
  {
    id: 'home-services',
    slug: 'home-services',
    name: 'Home Services',
    description:
      'Hire skilled electricians, plumbers, painters, and home maintenance experts.',
    businessCount: '60+ Businesses',
    icon: Wrench,
    accent: 'blue',
  },
  {
    id: 'technology-it',
    slug: 'technology-it',
    name: 'Technology & IT',
    description:
      'Find software agencies, laptop repair specialists, and IT support providers.',
    businessCount: '38+ Businesses',
    icon: Laptop,
    accent: 'purple',
  },
  {
    id: 'professional-services',
    slug: 'professional-services',
    name: 'Professional Services',
    description:
      'Reach chartered accountants, legal advisors, consultants, and agencies.',
    businessCount: '50+ Businesses',
    icon: Briefcase,
    accent: 'indigo',
  },
];
