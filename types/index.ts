export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  image: string;
  images?: string[];
  tags: string[];
  year: number;
  client?: string;
  url?: string;
}

export type ProjectCategory = 'web-development' | 'graphics-design' | 'branding' | 'web-design' | 'print' | 'illustration' | 'packaging' | 'flyers' | 'all';

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface NavigationItem {
  name: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}



