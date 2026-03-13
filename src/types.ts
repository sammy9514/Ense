// Product & Cart Types
export interface Product {
  id: number;
  name: string;
  subtitle: string;
  price: string;
  priceNum: number;
  image: string;
  category: 'all' | 'tops' | 'bottoms' | 'sets' | 'outerwear';
  sizes: string[];
  isNew?: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface Collection {
  id: number;
  tag: string;
  title: string;
  image: string;
  featured?: boolean;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  location: string;
  rating: number;
}
