import restaurantImg from '../assets/businesses/restaurant.jpg';
import hotelImg from '../assets/businesses/hotel.jpg';
import coachingImg from '../assets/businesses/coaching.jpg';
import healthcareImg from '../assets/businesses/healthcare.jpg';
import realestateImg from '../assets/businesses/realestate.jpg';
import salonImg from '../assets/businesses/salon.jpg';
import automotiveImg from '../assets/businesses/automotive.jpg';
import shoppingImg from '../assets/businesses/shopping.jpg';

// Demonstration business listings structured for future MongoDB API replacement.
export const featuredBusinesses = [
  {
    id: 'biz-01',
    name: 'Sangam Spice Kitchen',
    category: 'Restaurant',
    image: restaurantImg,
    rating: 4.8,
    reviews: 142,
    location: 'Civil Lines, Prayagraj',
    description:
      'Contemporary North Indian dining and artisan cafe known for fresh seasonal dishes and warm family seating.',
    status: 'Open',
    featured: true,
  },
  {
    id: 'biz-02',
    name: 'Triveni Grand Inn',
    category: 'Hotel',
    image: hotelImg,
    rating: 4.7,
    reviews: 98,
    location: 'MG Marg, Civil Lines, Prayagraj',
    description:
      'Modern boutique hotel offering comfortable executive suites, banquet halls, and attentive 24-hour hospitality.',
    status: 'Open',
    featured: true,
  },
  {
    id: 'biz-03',
    name: 'Sankalp Scholars Academy',
    category: 'Coaching Institute',
    image: coachingImg,
    rating: 4.9,
    reviews: 215,
    location: 'Katra, Prayagraj',
    description:
      'Result-oriented coaching center providing structured batches, test series, and mentorship for competitive exams.',
    status: 'Open',
    featured: true,
  },
  {
    id: 'biz-04',
    name: 'Arogya Care Clinic',
    category: 'Healthcare Clinic',
    image: healthcareImg,
    rating: 4.8,
    reviews: 116,
    location: 'Tagore Town, Prayagraj',
    description:
      'Multispecialty outpatient clinic featuring experienced physicians, diagnostic support, and patient-first care.',
    status: 'Open',
    featured: true,
  },
  {
    id: 'biz-05',
    name: 'Prayag Prime Properties',
    category: 'Real Estate Agency',
    image: realestateImg,
    rating: 4.6,
    reviews: 64,
    location: 'Ashok Nagar, Prayagraj',
    description:
      'Trusted property advisors assisting families and businesses with verified residential plots, flats, and commercial spaces.',
    status: 'Open',
    featured: true,
  },
  {
    id: 'biz-06',
    name: 'Aura Glow Salon & Spa',
    category: 'Beauty Salon',
    image: salonImg,
    rating: 4.8,
    reviews: 89,
    location: 'George Town, Prayagraj',
    description:
      'Unisex hair styling, skincare studio, and bridal makeover destination using premium salon-grade products.',
    status: 'Open',
    featured: true,
  },
  {
    id: 'biz-07',
    name: 'Apex Auto Care & Detailing',
    category: 'Automobile Service',
    image: automotiveImg,
    rating: 4.7,
    reviews: 74,
    location: 'Naini, Prayagraj',
    description:
      'Modern car servicing, ceramic coating, wheel alignment, and multi-point diagnostics by certified technicians.',
    status: 'Closed',
    featured: true,
  },
  {
    id: 'biz-08',
    name: 'Kaveri Heritage Emporium',
    category: 'Shopping Store',
    image: shoppingImg,
    rating: 4.6,
    reviews: 128,
    location: 'Chowk, Prayagraj',
    description:
      'Curated lifestyle retail showroom featuring ethnic wear, handcrafted decor, gifts, and festive collections.',
    status: 'Open',
    featured: true,
  },
];
