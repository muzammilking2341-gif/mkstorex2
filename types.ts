import { LucideIcon } from 'lucide-react';

// FIX: Add 'admin' and 'helper' to UserRole to support different user types.
export type UserRole = 'user' | 'admin' | 'helper';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  joinedDate: string;
  password?: string; // Added for user authentication
}

// FIX: Add Helper type for staff accounts.
export interface Helper extends User {
  role: 'helper';
  securityCode: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;      // Main thumbnail
  images?: string[];  // Gallery images
  category: string;
  subCategory?: string; // New field for specific sub-category
  badge?: string;
  description: string;
  sold?: number;
  freeShipping?: boolean;
  affiliateLink?: string; // New field for affiliate URL
  videoUrl?: string;      // New field for product video
  stockStatus?: 'in_stock' | 'out_of_stock'; // Legacy field, kept for compatibility
  stockQuantity?: number; // Numeric stock tracking
}

export interface FlashSaleItem extends Product {
  endTime: string; // ISO String for the specific sale end time
}

export interface CartItem extends Product {
  quantity: number;
}

export enum ChatSender {
  USER = 'user',
  BOT = 'bot'
}

export interface ChatMessage {
  id: string;
  sender: ChatSender;
  text: string;
  image?: string;
  relatedProductIds?: number[];
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  date: string;
  comment: string;
}

export interface SubCategory {
  id: string;
  name: string;
  icon: LucideIcon;
}

export interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  subCategories: SubCategory[];
}

export interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  tag: string;
}