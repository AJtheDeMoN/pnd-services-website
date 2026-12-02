export type ServiceCategory = "PLAN" | "DEVELOPMENT";

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  title: string;
  description: string | null;
  order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  body: string | null;
  coverImage: string | null;
  location: string | null;
  published: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string | null;
  coverImage: string | null;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryImage {
  id: string;
  imageUrl: string;
  caption: string | null;
  order: number;
}

export interface HeroSlide {
  id: string;
  imageUrl: string;
  headline: string | null;
  subtext: string | null;
  linkUrl: string | null;
  order: number;
  active: boolean;
}

export interface SiteSettings {
  id: number;
  siteName: string;
  tagline: string | null;
  logoUrl: string | null;
  contactEmail: string;
  contactPhone: string | null;
  address: string | null;
  facebookUrl: string | null;
  instagramUrl: string | null;
  linkedinUrl: string | null;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string | null;
}
