
export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export enum HomeStyle {
  MODERN = 'Modern',
  CLASSIC = 'Classic',
  INDUSTRIAL = 'Industrial',
  SCANDINAVIAN = 'Scandinavian'
}
