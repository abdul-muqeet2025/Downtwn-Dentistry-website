/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message?: string;
  preferredContact: string[]; // 'Email' | 'Phone' | 'Text'
  timestamp: string;
  status: 'new' | 'contacted' | 'completed';
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  source: string;
  date?: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  headline: string;
  description: string;
  benefits: string[];
  priceRange: string;
}

export interface GalleryCase {
  id: string;
  title: string;
  category: 'implant' | 'veneer' | 'denture' | 'cosmetic';
  beforeImage: string;
  afterImage: string;
  description: string;
}

export interface ClinicConfig {
  name: string;
  owner: string;
  address: string;
  phone: string;
  email: string;
  hours: { [key: string]: string };
  googleRating: number;
  reviewCount: number;
  alertBannerText?: string;
}
