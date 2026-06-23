export interface Project {
  slug: string;
  title: string;
  location: string;
  area: string;
  year: number;
  budget: string;
  description: string;
  challenge: string;
  solution: string;
  result: string;
  services: string[];
  brand: string;
  imageUrl: string;
  imageAlt: string;
  gallery: { url: string; alt: string }[];
  featured: boolean;
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
  process: string[];
  imageUrl: string;
  imageAlt: string;
  icon: string;
  priceRange: string;
  faq: { question: string; answer: string }[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  imageUrl: string;
  imageAlt: string;
  content: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  project: string;
  rating: number;
  text: string;
  date: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}
