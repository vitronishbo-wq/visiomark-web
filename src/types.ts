export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  applications: string[];
  image: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  iconName: string; // Lucide icon name
  description: string;
  items: ServiceItem[];
}

export interface ProductItem {
  id: string;
  title: string;
  category: 'personalizados' | 'tecnologia' | 'equipamentos' | 'escritorio';
  image: string;
  description: string;
  specifications: string[];
  minQuantity: number;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'branding' | 'tshirts' | 'canecas' | 'bones' | 'convites' | 'lonas' | 'viaturas' | 'acrilicos';
  image: string;
  client: string;
  year: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  rating: number;
}
