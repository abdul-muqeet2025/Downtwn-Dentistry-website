/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ClinicConfig, ServiceDetail, Review, GalleryCase } from './types';

export const DEFAULT_CLINIC_CONFIG: ClinicConfig = {
  name: 'Downtown Dentistry',
  owner: 'Dr. Jang Chou DDS, MS',
  address: '711 Navarro St #101, San Antonio, TX 78205, United States',
  phone: '+1 (210) 222-8260',
  email: 'info@sanantoniodowntowndentistry.com',
  googleRating: 4.9,
  reviewCount: 340,
  alertBannerText: 'Limited consultation slots available this week — call or book online today!',
  hours: {
    'Monday': '9:00 AM - 6:00 PM',
    'Tuesday': '9:00 AM - 6:00 PM',
    'Wednesday': '9:00 AM - 6:00 PM',
    'Thursday': '9:00 AM - 6:00 PM',
    'Friday': '9:00 AM - 6:00 PM',
    'Saturday': '9:00 AM - 2:00 PM',
    'Sunday': 'Closed'
  }
};

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'implants',
    slug: 'dental-implants',
    title: 'Dental Implants',
    headline: 'Dental Implants - Permanent Tooth Replacement',
    description: 'Restore your smile with premium titanium dental implants. Dr. Chou places implants with precision and expertise, delivering natural-looking results that last a lifetime.',
    benefits: [
      'Fixed solution that never slips or clicks',
      'Provides standard chewing capabilities',
      'Prevents jawbone shrinkage and bone loss',
      'Outstanding 95%+ clinical success rate'
    ],
    priceRange: '$3,000 - $6,000 per implant'
  },
  {
    id: 'veneers',
    slug: 'porcelain-veneers',
    title: 'Porcelain Veneers',
    headline: 'Porcelain Veneers - Transform Your Smile',
    description: "Premium porcelain veneers correct discoloration, chips, gaps, and misalignment. Get a Hollywood smile in just 2 visits with Dr. Chou's expert placement, designed completely customized for you.",
    benefits: [
      'Instant complete smile makeover',
      'Highly stain-resistant premium porcelain material',
      'Beautiful and natural light-reflecting appearance',
      'Long-lasting 10-15 year average lifespan'
    ],
    priceRange: '$1,500 - $2,500 per veneer'
  },
  {
    id: 'dentures',
    slug: 'premium-dentures',
    title: 'Premium Dentures',
    headline: 'Premium Dentures - Complete Smile Restoration',
    description: 'Custom-crafted dentures that fit perfectly and look natural. Available as full dentures, partial dentures, or implant-supported overdentures for ultimate security.',
    benefits: [
      'Individually custom-fitted to your gum line for comfort',
      'Natural-looking teeth aesthetics and color matching',
      'Significantly improved chewing and clear pronunciation',
      'Major facial muscle support and confidence boost'
    ],
    priceRange: '$1,200 - $8,000 depending on type'
  },
  {
    id: 'cosmetic',
    slug: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    headline: 'Cosmetic Dentistry - Smile Design & Enhancement',
    description: 'Comprehensive cosmetic services including professional in-office teeth whitening, precision composite bonding, digital smile design consultations, and full arch makeovers.',
    benefits: [
      'Highly personalized smile design plans',
      'Immediate stain removal and white brightening results',
      'Painless conservative restoration of chipped enamel',
      'Instant confidence boost in professional settings'
    ],
    priceRange: '$500 - $5,000 depending on services'
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    author: 'Eleanor Vance',
    rating: 5,
    text: 'Dr. Chou and his entire team are incredible. I received full porcelain veneers, and they look completely natural! Best dental experience of my life in downtown San Antonio.',
    source: 'Google Review',
    date: '2 weeks ago'
  },
  {
    id: 'rev-2',
    author: 'Marcus Rodriguez',
    rating: 5,
    text: 'A board-certified prosthodontist makes a huge difference. Dr. Chou completed my dental implant surgery flawlessly. Everything was painless, transparent, and stellar. High-end equipment too!',
    source: 'Google Review',
    date: '1 month ago'
  },
  {
    id: 'rev-3',
    author: 'Sarah Jenkins',
    rating: 5,
    text: 'My custom partial dentures fit perfectly from day one. I can eat all my favorite foods again without any pain or slipping. Absolute master of restoration!',
    source: 'Google Review',
    date: '3 months ago'
  },
  {
    id: 'rev-4',
    author: 'David L.',
    rating: 5,
    text: 'Amazing staff and convenient location! Dr. Chou takes his time to explain every single detail, outlining options clear and professional. Truly deserves his outstanding reviews.',
    source: 'Google Review',
    date: '6 months ago'
  }
];

export const GALLERY_CASES: GalleryCase[] = [
  {
    id: 'case-1',
    title: 'Full Mouth Restoration',
    category: 'implant',
    beforeImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=400',
    description: 'Full arch implant-supported overdenture providing standard strength and life-changing aesthetics.'
  },
  {
    id: 'case-2',
    title: 'Premium Cosmetic Veneers',
    category: 'veneer',
    beforeImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    description: '8 Upper porcelain veneers to correct moderate discoloration, spacing, and minor alignment flaws.'
  },
  {
    id: 'case-3',
    title: 'Single Anterior Implant',
    category: 'implant',
    beforeImage: 'https://images.unsplash.com/photo-1552642986-ccb41e7059e7?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    description: 'Perfect shade matching on a single front tooth implant after custom restoration.'
  },
  {
    id: 'case-4',
    title: 'Hollywood Smile Makeover',
    category: 'cosmetic',
    beforeImage: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    description: 'Professional whitening combined with 4 anterior cosmetic veneers for a bright, balanced contour.'
  },
  {
    id: 'case-5',
    title: 'Complete Lower Denture',
    category: 'denture',
    beforeImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400',
    description: 'Custom high-definition premium denture crafted to restore active bite force and sound verbalization.'
  },
  {
    id: 'case-6',
    title: 'Aesthetic Enamel Bonding',
    category: 'cosmetic',
    beforeImage: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=400',
    description: 'Conservative restoration of dynamic tooth length on front incisors after accidental chipping.'
  }
];
