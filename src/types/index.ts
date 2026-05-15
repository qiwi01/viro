// Vori Types

export type CategoryType = 'fashion' | 'automobiles' | 'electronics' | 'beauty';
export type Gender = 'men' | 'women' | 'unisex';
export type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type SortOption = 'newest' | 'price-low' | 'price-high' | 'popular';

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface ProductVariant {
  id: string;
  size?: string;
  color?: string;
  colorHex?: string;
  stock: number;
  price: number;
  salePrice?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryType: CategoryType;
  category: string;
  gender: Gender;
  brand: string;
  images: ProductImage[];
  variants: ProductVariant[];
  basePrice: number;
  salePrice?: number;
  onSale: boolean;
  isNew: boolean;
  isTrending: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  createdAt: string;
  material?: string;
  careInstructions?: string;
  sizes?: string[];
  colors?: { name: string; hex: string }[];
}

export interface CartItem {
  id: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  phone?: string;
  addresses: Address[];
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  shippingAddress: Address;
  deliveryMethod: string;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentRef?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minPurchase: number;
  maxUses: number;
  currentUses: number;
  expiresAt: string;
  isActive: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  productId: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'order' | 'payment' | 'shipping' | 'inventory' | 'admin';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface SearchSuggestion {
  text: string;
  type: 'product' | 'category' | 'brand';
  slug?: string;
}

export interface FlashSale {
  id: string;
  title: string;
  discount: number;
  endsAt: string;
  productIds: string[];
}