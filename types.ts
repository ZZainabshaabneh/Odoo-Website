export enum PageRoute {
  HOME = '/',
  ABOUT = '/about',
  BASICS = '/odoo-basics',
  FUNCTIONAL = '/odoo-18-functional',
  TEMPLATES = '/templates',
  BLOG = '/blog',
  CONTACT = '/contact',
}

export interface NavItem {
  label: string;
  path: PageRoute;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  imageUrl: string;
  category: string;
}

export interface TemplateItem {
  id: number;
  title: string;
  description: string;
  format: 'PDF' | 'XLSX' | 'XML';
  downloads: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
