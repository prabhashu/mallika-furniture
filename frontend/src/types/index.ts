export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  subCategory: string;
  description: string;
  image?: string;
  // ✅ UPDATED: Added these fields for your Home Page & Stock Logic
  isNew?: boolean;
  isNewArrival?: boolean; // Matches your Backend model
  isHot?: boolean;        // For "Hot Selling Items"
  stock: number;          // Made required for Stock Control
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  subCategories: string[];
  image?: string;
}

export type SortOption = 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

export interface UserProfile {
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  phone: string;
  profilePicture?: string;
}

export interface Address {
  name: string;
  address: string;
  city: string;
  district?: string;
  landmark?: string;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  district: string;
  notes?: string;
  date: string;
  status:
  'Payment Pending' |
  'Processing' |
  'Preparing Order' |
  'Ready for Pickup' |
  'Out for Delivery' |
  'Delivered' |
  'Cancelled';
  paymentMethod: 'payhere' | 'whatsapp';
  paymentStatus: 'Pending' | 'Confirmed' | 'Failed';
  total: number;
  subtotal: number;
  deliveryFee: number;
  items: CartItem[];
}

// ✅ ADDED: Type definition for Admin Panel Settings
export interface SiteSettings {
  heroTitle?: string;
  heroSubtitle?: string;
  deliveryFee?: number;
  freeDeliveryThreshold?: number;
}