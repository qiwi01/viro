# Vori Fashion Marketplace — Complete Educational Guide

This document is a **line-by-line explanation** of every file in the Vori project.
It's designed to help you understand how a modern Next.js e-commerce platform works,
so you can build one yourself and teach others.

---

## Table of Contents

1. [Project Architecture Overview](#1-project-architecture-overview)
2. [Types System (`src/types/index.ts`)](#2-types-system)
3. [Product Data (`src/data/products.ts`)](#3-product-data)
4. [Utility Functions (`src/lib/utils.ts`)](#4-utility-functions)
5. [State Management (Zustand Stores)](#5-state-management)
   - [Cart Store](#51-cart-store-srccartstorets)
   - [Wishlist Store](#52-wishlist-store-srcwishliststorets)
   - [UI Store](#53-ui-store-srcuistorets)
6. [Global Styles (`src/app/globals.css`)](#6-global-styles)
7. [Root Layout (`src/app/layout.tsx`)](#7-root-layout)
8. [Home Page (`src/app/page.tsx`)](#8-home-page)
9. [Shop Page (`src/app/fashion/page.tsx`)](#9-shop-page)
10. [Product Detail Page (`src/app/fashion/[slug]/page.tsx`)](#10-product-detail-page)
11. [Cart Page (`src/app/cart/page.tsx`)](#11-cart-page)
12. [Checkout Page (`src/app/checkout/page.tsx`)](#12-checkout-page)
13. [Authentication Pages](#13-authentication-pages)
14. [User Dashboard (`src/app/account/page.tsx`)](#14-user-dashboard)
15. [Admin Dashboard (`src/app/admin/page.tsx`)](#15-admin-dashboard)
16. [Wishlist Page (`src/app/wishlist/page.tsx`)](#16-wishlist-page)
17. [Layout Components](#17-layout-components)
18. [Shared Components](#18-shared-components)
19. [Business Features Explained](#19-business-features-explained)
20. [Future Expansion](#20-future-expansion)

---

## 1. Project Architecture Overview

### Tech Stack

```
Frontend:    Next.js 16 (App Router) + React 19
Styling:     Tailwind CSS v4 (utility-first CSS framework)
Animations:  Framer Motion (React animation library)
State:       Zustand (lightweight state management, like Redux but simpler)
Icons:       React Icons / Heroicons (SVG icon library)
Notifications: React Hot Toast (toast notification library)
Fonts:       Playfair Display (serif headings) + Inter (sans body)
             loaded via next/font/google (built-in Next.js font optimization)
Payments:    Paystack (African payments gateway)
```

### Folder Structure Explained

```
vori-app/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout (wraps every page)
│   │   ├── page.tsx            # Home page (/)
│   │   ├── globals.css         # Global CSS styles
│   │   ├── fashion/
│   │   │   ├── page.tsx        # Shop / Products listing (/fashion)
│   │   │   └── [slug]/
│   │   │       └── page.tsx    # Product detail (/fashion/any-product)
│   │   ├── cart/page.tsx       # Cart page
│   │   ├── checkout/
│   │   │   └── page.tsx        # Checkout page
│   │   ├── login/page.tsx      # Login page
│   │   ├── register/page.tsx   # Register page
│   │   ├── forgot-password/    # Forgot password page
│   │   ├── reset-password/     # Reset password page
│   │   ├── account/page.tsx    # User dashboard
│   │   ├── admin/page.tsx      # Admin dashboard
│   │   └── wishlist/page.tsx   # Wishlist page
│   ├── components/             # Reusable React components
│   │   ├── layout/             # Layout components
│   │   │   ├── Header.tsx      # Navigation header
│   │   │   ├── Footer.tsx      # Site footer
│   │   │   └── MobileMenu.tsx  # Mobile hamburger menu
│   │   ├── product/
│   │   │   └── ProductCard.tsx # Product card (reused everywhere)
│   │   ├── cart/
│   │   │   └── CartDrawer.tsx  # Floating cart slideover
│   │   └── shared/
│   │       └── SearchModal.tsx # Search overlay modal
│   ├── store/                  # Zustand state management
│   │   ├── cartStore.ts        # Cart state & actions
│   │   ├── wishlistStore.ts    # Wishlist state & actions
│   │   └── uiStore.ts          # UI state (menus, search, etc.)
│   ├── data/
│   │   └── products.ts         # Mock product data (15 products)
│   ├── lib/
│   │   └── utils.ts            # Helper functions
│   └── types/
│       └── index.ts            # TypeScript type definitions
└── postcss.config.mjs          # PostCSS config for Tailwind
```

### How Next.js App Router Works

In Next.js 13+, the `app/` directory uses a **file-based routing system**:

- `app/page.tsx` → Route: `/` (Home page)
- `app/fashion/page.tsx` → Route: `/fashion` (Shop page)
- `app/fashion/[slug]/page.tsx` → Route: `/fashion/any-product` (dynamic route)
- `app/cart/page.tsx` → Route: `/cart`
- `app/layout.tsx` → Wraps ALL pages (header, footer, loader)

Each page is a **React Server Component by default**, but since we use
`'use client'` at the top, they become **Client Components** that can use
`useState`, `useEffect`, and browser APIs.

---

## 2. Types System

**File:** `src/types/index.ts`

### Why we need types

TypeScript types define the **shape of our data**. They act as a contract:
"this object MUST have these properties with these data types."
This catches bugs at compile time rather than runtime.

### Key Types Explained

```typescript
// A product's category - only these 4 values are allowed
export type CategoryType = 'fashion' | 'automobiles' | 'electronics' | 'beauty';

// Order status - only these values can exist
export type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

// A product image with unique ID, URL, and alt text for accessibility
export interface ProductImage {
  id: string;
  url: string;
  alt: string;  // alt text is important for screen readers
}

// Each variant is a specific size/color combination with its own stock and price
export interface ProductVariant {
  id: string;
  size?: string;      // Optional (bags might not have sizes)
  color?: string;     // Optional
  colorHex?: string;  // Hex code for color swatches
  stock: number;      // How many are in inventory
  price: number;      // Price in Naira (NGN)
  salePrice?: number; // Sale price (optional, only when on sale)
}

// A full product with all its data
export interface Product {
  id: string;
  name: string;
  slug: string;         // URL-friendly name: "Signature Tailored Blazer" -> "signature-tailored-blazer"
  description: string;   // Full product description
  categoryType: CategoryType; // 'fashion', 'automobiles', etc. (for future expansion)
  category: string;      // e.g. "Blazers", "Dresses", "Shoes"
  gender: Gender;        // 'men', 'women', or 'unisex'
  brand: string;
  images: ProductImage[];
  variants: ProductVariant[];
  basePrice: number;     // Original price
  salePrice?: number;    // Discounted price
  onSale: boolean;
  isNew: boolean;
  isTrending: boolean;
  rating: number;        // 1-5 star rating
  reviewCount: number;   // Number of customer reviews
  tags: string[];        // For search: ['shirt', 'linen', 'summer']
  createdAt: string;     // ISO date string for sorting by "newest"
}

// Cart item = product + chosen variant + quantity
export interface CartItem {
  id: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

// Customer shipping address
export interface Address {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;  // Primary address for checkout
}

// User account
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  addresses: Address[];
  role: 'user' | 'admin';  // Admin can access /admin dashboard
}

// A placed order
export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  shippingAddress: Address;
  status: OrderStatus;       // pending → paid → processing → shipped → delivered
  total: number;
  createdAt: string;
}
```

### Why `?` makes properties optional

```typescript
color?: string;  // The ? means this property might not exist
```
This is useful because:
- A belt might not have a "size" in the same way shoes do
- A product might have no variants yet
- Optional props can be `undefined` without causing TypeScript errors

---

## 3. Product Data

**File:** `src/data/products.ts`

### What this file does

This file provides **15 mock products** with realistic fashion data.
In a real app, this data would come from a database (PostgreSQL/MongoDB)
via an API. For now, we hardcode it so the app has content to display.

### Product data structure (using product 1 as example)

```typescript
{
  id: '1',
  name: 'Signature Tailored Blazer',
  slug: 'signature-tailored-blazer',   // URL-safe version of name
  description: 'Crafted from premium Italian wool...',  // Full description
  categoryType: 'fashion',              // For future multi-category expansion
  category: 'Blazers',                   // Filterable category
  gender: 'men',                         // Filter by gender
  brand: 'Vori',                         // Filter by brand
  images: [
    { id: '1a', url: 'https://...', alt: 'Tailored Blazer Front' },
    { id: '1b', url: 'https://...', alt: 'Tailored Blazer Detail' },
  ],
  variants: [
    { id: '1-s', size: 'S', stock: 10, price: 189000, salePrice: 159000 },
    { id: '1-m', size: 'M', stock: 15, price: 189000, salePrice: 159000 },
  ],
  basePrice: 189000,           // Original price in Naira
  salePrice: 159000,           // Discounted price
  onSale: true,                // Is this product currently on sale?
  isNew: false,
  isTrending: true,
  rating: 4.8,
  reviewCount: 124,
  tags: ['blazer', 'formal', 'wool', 'italian'],  // For search
  createdAt: '2026-04-01',
  sizes: ['S', 'M', 'L', 'XL'],
  colors: [
    { name: 'Navy', hex: '#1B2A4A' },
    { name: 'Charcoal', hex: '#36454F' },
  ],
}
```

### Why we use Unsplash images

All product images come from **Unsplash** (a free stock photo service).
The URLs include `w=800` or `w=600` to control image size, which:
- Reduces bandwidth usage
- Speeds up page load
- Looks crisp on high-resolution screens

### Helper data structures

```typescript
// Flash sale - a time-limited promotion
export const flashSales = [{
  id: 'fs1',
  title: 'Summer Sale',
  discount: 20,                       // 20% off
  endsAt: '2026-06-15T23:59:59Z',     // ISO date when sale ends
  productIds: ['1', '4', '8', '10', '14'],  // Products included
}];

// Categories for the homepage grid
export const categories = [
  { id: 'c1', name: 'New Arrivals', slug: 'new-arrivals', image: '...' },
  // slug is used to create filter URLs: /fashion?category=new-arrivals
];

// Customer testimonials for social proof
export const testimonials = [
  { id: 't1', name: 'Chioma O.', role: 'Fashion Blogger', text: '...', rating: 5, avatar: 'CO' },
];
```

---

## 4. Utility Functions

**File:** `src/lib/utils.ts`

Each utility function serves a specific purpose:

### `formatPrice(price: number): string`

```typescript
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,  // No decimal places for Naira
    maximumFractionDigits: 0,
  }).format(price);
  // Input: 189000
  // Output: "₦189,000"
}
```

**Why `Intl.NumberFormat`?**
- It's built into JavaScript (no library needed)
- Handles currency formatting correctly per locale
- Adds commas, currency symbol, etc.
- `en-NG` = English (Nigeria) → ₦ symbol
- `NGN` = Nigerian Naira

**Why `minimumFractionDigits: 0`?**
- Most Nigerian price displays don't use kobo (cents)
- So ₦189,000 instead of ₦189,000.00

### `classNames(...classes)`

```typescript
export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
  // Usage: classNames('btn', isActive && 'btn-active', className)
  // Filters out falsy values, joins remaining with space
}
```

**Why filter Boolean?**
- `Boolean` is the JavaScript `Boolean` function used as a filter callback
- `false`, `undefined`, `null`, `''`, `0` are all "falsy" - they get filtered out
- Only truthy string values remain and get joined with spaces

### `truncate(str, length)`

```typescript
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}
// "This is a long product name..." (truncated to 25 chars)
// Used in product cards where space is limited
```

### `getTimeRemaining(endDate)`

```typescript
export function getTimeRemaining(endDate: string) {
  const total = Date.parse(endDate) - Date.now();
  // Date.parse converts "2026-06-15T..." to milliseconds since 1970
  // Date.now() = current time in milliseconds
  // total = milliseconds until the sale ends

  if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));

  return { days, hours, minutes, seconds };
}
```

**Math explanation:**
- `total` is in milliseconds
- `total / 1000` → seconds
- `total / 1000 / 60` → minutes
- `total / 1000 / 60 / 60` → hours
- `total / 1000 / 60 / 60 / 24` → days
- `% 60` gives the remainder after dividing by 60 (used for seconds/minutes)

### `generateId()`

```typescript
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
  // Math.random() → "0.5h4k2..." → removes "0." → adds timestamp
  // Result: "h4k2fj3s1m8x6" (random + timestamp = unique)
}
```

### `calculateDiscount(original, sale)`

```typescript
export function calculateDiscount(original: number, sale: number): number {
  return Math.round(((original - sale) / original) * 100);
  // (189000 - 159000) / 189000 * 100 = 15.87... → rounded to 16
  // Displays "16% Off" badge on sale items
}
```

---

## 5. State Management

### 5.1 Cart Store (`src/store/cartStore.ts`)

**What is Zustand?**
Zustand is a state management library. Think of it as a **global variable**
that any component can read from or write to, but with proper React
re-rendering built in.

**Store anatomy:**

```typescript
import { create } from 'zustand';

// Step 1: Define the interface (what functions & data exist)
interface CartStore {
  // State (data)
  items: CartItem[];
  coupon: Coupon | null;
  discount: number;
  isOpen: boolean;

  // Actions (functions that modify state)
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: () => void;

  // Computed values
  getSubtotal: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

// Step 2: Create the store with create()
export const useCartStore = create<CartStore>((set, get) => ({
  // Initial state
  items: [],
  coupon: null,
  discount: 0,
  isOpen: false,
  ...
}));
```

**Key concept:** `set()` and `get()`

- `set(newState)` — Updates the store's state (triggers re-renders)
- `get()` — Reads the current state (for computed values)

**How `addItem` works:**

```typescript
addItem: (product, variant, quantity = 1) => {
  set((state) => {
    // Check if this exact product+variant is ALREADY in the cart
    const existingIndex = state.items.findIndex(
      (item) => item.product.id === product.id && item.variant.id === variant.id
    );

    if (existingIndex >= 0) {
      // Found → increment quantity instead of duplicating
      const updated = [...state.items];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity,
      };
      return { items: updated };
    }

    // Not found → create new cart item
    const newItem: CartItem = {
      id: `${product.id}-${variant.id}-${Date.now()}`,
      product,
      variant,
      quantity,
    };
    return { items: [...state.items, newItem] };
  });
},
```

**Business logic:**
- If the same product+size is already in the cart, we just increase quantity
- We generate a unique ID for each cart item (using product ID + variant ID + timestamp)
- This prevents duplicates and enables tracking individual items

**How `getTotal` calculates shipping:**

```typescript
getTotal: () => {
  const subtotal = get().getSubtotal();
  const shipping = subtotal > 100000 ? 0 : 5000;  // Free shipping over ₦100k
  return subtotal + shipping - get().discount;
},
```

This implements the business rule: **Free shipping on orders over ₦100,000**

### 5.2 Wishlist Store (`src/store/wishlistStore.ts`)

```typescript
export const useWishlistStore = create<WishlistStore>((set, get) => ({
  items: [],                     // Array of Product objects

  addItem: (product) => {
    set((state) => {
      if (state.items.find((p) => p.id === product.id)) return state;
      return { items: [...state.items, product] };
    });
  },

  toggleItem: (product) => {
    // If exists, remove it; if not, add it
    const exists = get().items.find((p) => p.id === product.id);
    if (exists) {
      get().removeItem(product.id);
    } else {
      get().addItem(product);
    }
  },

  isWishlisted: (productId) => {
    return get().items.some((p) => p.id === productId);
  },

  moveToCart: (productId) => {
    // Returns the product so the caller can add it to the cart
    const product = get().items.find((p) => p.id === productId);
    if (product) {
      get().removeItem(productId);
      return product;
    }
    return null;
  },
}));
```

**Pattern:** `toggleItem` is the most useful — it handles both add and remove
in one function. The heart icon just calls toggleItem and the store figures
out which action to take.

### 5.3 UI Store (`src/store/uiStore.ts`)

Tracks UI state like whether the search/mobile menu/cart is open:

```typescript
export const useUIStore = create<UIStore>((set, get) => ({
  isSearchOpen: false,
  isMobileMenuOpen: false,
  isDarkMode: false,
  viewMode: 'grid',           // Product grid vs list view
  recentlyViewed: [],          // Array of product IDs
  isLoaded: false,

  addRecentlyViewed: (productId) => {
    const { recentlyViewed } = get();
    const filtered = recentlyViewed.filter((id) => id !== productId);
    // Remove if already exists, then prepend and keep only last 10
    set({ recentlyViewed: [productId, ...filtered].slice(0, 10) });
  },
}));
```

**Important pattern:** The `addRecentlyViewed` function:
1. Removes the product if it's already in the list (so it moves to front)
2. Adds it to the FRONT (newest first)
3. Keeps only the most recent 10 items (`slice(0, 10)`)

---

## 6. Global Styles

**File:** `src/app/globals.css`

### Tailwind v4 vs v3

In Tailwind v4, instead of `@tailwind base; @tailwind components; @tailwind utilities;`
we use `@import "tailwindcss";`. The `@theme` directive replaces `tailwind.config.js`
for custom values.

### @theme Directive

```css
@theme {
  --color-gold: #D4AF37;
  --color-gold-light: #F5E6B8;
  --color-beige: #F5F0E8;
  --color-charcoal: #1A1A1A;
  --color-off-black: #0A0A0A;
  --color-soft-white: #FAFAF8;
  --color-cream: #FFFDD0;
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
}
```

This creates custom Tailwind utility classes:
- `bg-gold` → background color #D4AF37
- `text-gold` → text color #D4AF37
- `font-heading` → font-family Playfair Display
- `font-body` → font-family Inter

### CSS Reset

```css
* { margin: 0; padding: 0; box-sizing: border-box; }
```
- `margin: 0; padding: 0;` — Removes default browser spacing
- `box-sizing: border-box;` — Makes padding & border included in width calculations
  (Without this, `width: 100%` + `padding: 20px` = 100% + 40px overflow)

### Luxury Loader CSS

The loader uses `position: fixed; inset: 0;` to cover the entire screen.
The `.hidden` class uses `pointer-events: none` to make it unclickable
and `visibility: hidden` to remove from accessibility tree.

`clamp()` is used for responsive font sizes:
```css
font-size: clamp(3rem, 8vw, 6rem);
```
- Minimum: 3rem (48px on small screens)
- Preferred: 8vw (8% of viewport width)
- Maximum: 6rem (96px on large screens)

### Animations

```css
@keyframes loaderFadeIn {
  to { opacity: 1; }
}
@keyframes loaderLine {
  0% { width: 0; }
  60% { width: 60%; }
  100% { width: 40%; }
}
```

The loader line animation:
- Starts at 0 width (invisible)
- Grows to 60% width (feels like progress)
- Shrinks to 40% (creates a "pulse" effect before transitioning out)

### Media Queries

```css
@media (min-width: 1024px) {
  .admin-sidebar { transform: translateX(0); }
}
```
This shows the admin sidebar on desktop but hides it on mobile.
The `transform: translateX(-100%)` slides it off-screen to the left.

---

## 7. Root Layout

**File:** `src/app/layout.tsx`

### What this file does

This is the **entry point** for the entire app. Every page gets wrapped
inside this layout. Think of it as the "frame" that contains:
- The luxury loader (shows on initial load)
- The header (visible on every page)
- The mobile menu (hidden until toggled)
- The cart drawer (hidden until toggled)
- The search modal (hidden until toggled)
- The main content (changes per page)
- The footer (visible on every page)
- Toast notifications

### Font Loading (next/font)

```typescript
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',  // CSS variable name
  display: 'swap',              // Show fallback font until custom font loads
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
```

**Why `next/font` instead of a `<link>` tag?**
- Next.js automatically downloads fonts at build time
- No external requests → faster loading
- Automatically generates the right CSS
- `display: 'swap'` shows a system font first, then swaps in the custom font
  (prevents invisible text while font loads)

### Luxury Loader Logic

```typescript
const [showLoader, setShowLoader] = useState(true);
const [loaderHidden, setLoaderHidden] = useState(false);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoaderHidden(true);      // Start fade-out animation
    setLoaded();
    setTimeout(() => setShowLoader(false), 800);  // Remove from DOM after fade
  }, 3200);
  return () => clearTimeout(timer);
}, [setLoaded]);
```

**Sequence:**
1. `showLoader = true` → Loader is visible
2. After 3.2 seconds → `loaderHidden = true` → CSS fade-out begins
3. After 4.0 seconds (3200 + 800) → `showLoader = false` → Loader removed from DOM

### Page Transitions with Framer Motion

```typescript
<AnimatePresence mode="wait">
  <motion.div
    initial={{ opacity: 0, y: 10 }}    // Start invisible, slightly down
    animate={{ opacity: 1, y: 0 }}     // Fade in and slide up
    exit={{ opacity: 0, y: -10 }}      // Fade out and slide up
    transition={{ duration: 0.4, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
</AnimatePresence>
```

**AnimatePresence** monitors when children change (page navigation)
and plays the exit animation before the enter animation.

### Scroll Lock

```typescript
useEffect(() => {
  if (isOpen || isMobileMenuOpen) {
    document.body.style.overflow = 'hidden';  // Prevent background scroll
  } else {
    document.body.style.overflow = '';         // Restore scrolling
  }
  return () => { document.body.style.overflow = ''; };
}, [isOpen, isMobileMenuOpen]);
```

When the cart drawer or mobile menu is open, scrolling the background
would be confusing. This locks the body scroll.

---

## 8. Home Page

**File:** `src/app/page.tsx`

### Page Structure

The home page has **8 sections**, each separated by spacing:

1. **Hero Banner** — Full-screen image carousel with text overlay
2. **Categories Grid** — 6 clickable category images
3. **Flash Sale** — Dark section with countdown timer and sale products
4. **Trending Products** — 8-product grid with "Most Wanted" heading
5. **Brand Story** — About Vori with image + text
6. **New Arrivals** — 4 latest products
7. **Testimonials** — Rotating customer reviews
8. **Instagram Showcase** — 8 image social proof grid
9. **Newsletter** — Email signup with dark background

### Hero Section - Auto-rotating Slides

```typescript
const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    setCurrentHeroSlide((prev) => (prev + 1) % 3);  // Cycle 0→1→2→0→1...
  }, 5000);  // Every 5 seconds
  return () => clearInterval(timer);
}, []);
```

**The math:** `(prev + 1) % 3` cycles through 0, 1, 2, then wraps back to 0.
This gives infinite rotation through the 3 slides.

### Hero Slides Array

```typescript
const heroSlides = [
  {
    title: 'Summer Collection',
    subtitle: 'Elegance Redefined',
    description: '...',
    cta: 'Shop Now',
    link: '/fashion?filter=new',
    image: 'https://...',  // Background image URL
    textColor: 'text-white',
  },
  // ... 2 more slides
];
```

Each slide has its own background image, text, and CTA button link.
`link` contains URL query parameters that the Shop page will read.

### Displaying Slides with Transition

```typescriptx
{heroSlides.map((slide, index) => (
  <div
    key={index}
    className={`absolute inset-0 transition-opacity duration-1000 ${
      index === currentHeroSlide ? 'opacity-100' : 'opacity-0'
    }`}
  >
    <div className="absolute inset-0 bg-black/40 z-10" />  {/* Dark overlay */}
    <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
  </div>
))}
```

**Key technique:** ALL slides are rendered at all times, but only the
current one is visible (opacity: 1). The others are hidden (opacity: 0).
The `transition-opacity duration-1000` creates a smooth 1-second crossfade.

The `bg-black/40` overlay ensures white text is readable on any image.

### Animated Text Entrance

```typescriptx
<motion.h1
  key={`title-${currentHeroSlide}`}
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.1 }}
>
  {heroSlides[currentHeroSlide].title}
</motion.h1>
```

**Why `key={`title-${currentHeroSlide}`}`?**
- React uses the `key` prop to track elements
- When the slide changes, the key changes
- React destroys the old element and creates a new one
- Framer Motion sees a new element and plays the entrance animation
- Each element has a different delay (0.1s, 0.2s, 0.3s) for staggered animation

### Flash Sale Countdown Timer

```typescript
const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

useEffect(() => {
  const timer = setInterval(() => {
    if (flashSales.length > 0) {
      setTimeLeft(getTimeRemaining(flashSales[0].endsAt));
    }
  }, 1000);  // Update every 1 second
  return () => clearInterval(timer);
}, []);
```

The timer updates every second, causing the countdown display to
re-render with the new values.

### Product Grid Filtering

```typescript
const saleProducts = products.filter(p => p.onSale).slice(0, 4);
const trendingProducts = products.filter(p => p.isTrending).slice(0, 8);
const newProducts = products.filter(p => p.isNew).slice(0, 4);
```

Each section gets its own subset of products:
- `filter()` creates a new array with only matching products
- `slice(0, N)` takes only the first N items

---

## 9. Shop Page

**File:** `src/app/fashion/page.tsx`

### Why Split into Two Components?

```typescript
function ShopContent() {
  // ... all the shop logic
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
```

**Why we need Suspense:**
- `useSearchParams()` needs to read URL parameters
- In Next.js App Router, `useSearchParams()` must be wrapped in a `<Suspense>` boundary
- This is because the route might be statically rendered, and search params are dynamic
- The `fallback` shows while the component is loading

### Reading URL Parameters

```typescript
const searchParams = useSearchParams();

useEffect(() => {
  const gender = searchParams.get('gender');    // ?gender=men
  const category = searchParams.get('category'); // ?category=blazers
  const filter = searchParams.get('filter');     // ?filter=new
  const sale = searchParams.get('sale');         // ?sale=true

  if (gender) setSelectedGender(gender);
  if (category) {
    const cat = category.charAt(0).toUpperCase() + category.slice(1);
    // "blazers" → "Blazers"
    if (allCategories.includes(cat)) setSelectedCategory(cat);
  }
  if (filter === 'new') setShowNewOnly(true);
  if (sale === 'true') setShowSaleOnly(true);
}, [searchParams]);
```

**How it works:**
1. User clicks "Shop Men" on the home page → navigates to `/fashion?gender=men`
2. This page reads `?gender=men` from the URL
3. Sets `selectedGender` to "men"
4. The filter system automatically shows only men's products

### Product Filtering with useMemo

```typescript
const filteredProducts = useMemo(() => {
  let result = [...products];  // Start with all products

  // Apply each filter in sequence:
  if (selectedGender) {
    result = result.filter(p => p.gender === selectedGender || p.gender === 'unisex');
  }
  if (selectedCategory && selectedCategory !== 'All') {
    result = result.filter(p => p.category === selectedCategory);
  }
  if (selectedSizes.length > 0) {
    result = result.filter(p => p.sizes?.some(s => selectedSizes.includes(s)));
  }
  // ... more filters
  // Finally sort:
  switch (sortBy) {
    case 'price-low': result.sort((a, b) => (a.salePrice || a.basePrice) - (b.salePrice || b.basePrice)); break;
    // ...
  }
  return result;
}, [selectedGender, selectedCategory, selectedSizes, selectedBrand, priceRange, showSaleOnly, showNewOnly, sortBy]);
```

**Why `useMemo`?**
- `useMemo` only re-computes when its dependencies change
- Without it, `filteredProducts` would re-compute on EVERY render
- This is important because array filtering is computationally expensive

**The filter pipeline:**
1. Start with all products
2. Filter by gender (or include unisex)
3. Filter by category
4. Filter by sizes that overlap
5. Filter by brand
6. Filter by price range
7. Filter for sale-only
8. Filter for new-only
9. Sort by selected sort option

### Gender Filter with Unisex

```typescript
result = result.filter(p => p.gender === selectedGender || p.gender === 'unisex');
```
When filtering by "men", we ALSO include unisex products. This is important
because unisex items (like sneakers or accessories) should appear in both
men's and women's views.

### Category Name Capitalization

```typescript
const cat = category.charAt(0).toUpperCase() + category.slice(1);
```

URL parameters are lowercase: `?category=blazers`
But our data uses "Blazers". So we capitalize the first letter.

---

## 10. Product Detail Page

**File:** `src/app/fashion/[slug]/page.tsx`

### Dynamic Route with [slug]

The folder name `[slug]` in square brackets tells Next.js:
"This is a dynamic route. The actual value can be anything."

- `/fashion/signature-tailored-blazer` → `params.slug = "signature-tailored-blazer"`
- `/fashion/floral-midi-dress` → `params.slug = "floral-midi-dress"`

### Finding the Product

```typescript
const params = useParams();
const product = products.find(p => p.slug === params.slug);
```

`products.find()` returns the FIRST product matching the condition,
or `undefined` if nothing matches.

### Not Found Handling

```typescript
if (!product) {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center">
        <h1 className="text-4xl font-heading mb-4">Product Not Found</h1>
        <p className="text-gray-500 mb-8">This product does not exist or has been removed.</p>
        <Link href="/fashion" className="btn-primary">Back to Shop</Link>
      </div>
    </div>
  );
}
```

If someone visits `/fashion/nonexistent-product`, they see a friendly
error message instead of a blank page or crash.

### Image Gallery

```typescript
const [selectedImage, setSelectedImage] = useState(0);
```

The main image changes based on which thumbnail the user clicks.
`selectedImage` is an index into the `product.images` array.

**Thumbnail highlighting:**
```typescriptx
className={`... border-2 ${
  index === selectedImage ? 'border-black' : 'border-transparent hover:border-gray-300'
}`}
```
The selected thumbnail has a black border; others are transparent
but show a gray border on hover.

### Size Selection

```typescript
const isOutOfStock = variant && variant.stock === 0;
```

**Out of stock logic:**
```typescriptx
<button
  onClick={() => !isOutOfStock && setSelectedSize(size)}
  disabled={isOutOfStock}
  className={`... ${
    isOutOfStock
      ? 'border-gray-100 text-gray-300 cursor-not-allowed line-through'
      : 'border-gray-200 hover:border-gray-400'
  }`}
>
  {size}
</button>
```

Out of stock sizes:
- Are grayed out (text-gray-300)
- Have a line through them (`line-through`)
- Cannot be clicked (`cursor-not-allowed`)
- Have onClick disabled (`disabled` attribute)

### Color Selection

```typescript
<button
  onClick={() => setSelectedColor(color.name)}
  className={`w-8 h-8 rounded-full border-2 ${
    selectedColor === color.name
      ? 'border-black scale-110'     // Selected: black border, slightly larger
      : 'border-gray-200 hover:border-gray-400'
  }`}
  style={{ backgroundColor: color.hex }}  // Dynamic color from data
  title={color.name}  // Tooltip on hover
/>
```

The color swatches show the actual color using inline `style`.
The selected color is scaled up 110% and has a black border.

### Add to Cart with Variant

```typescript
const handleAddToCart = () => {
  const size = selectedSize || product.sizes?.[0] || 'ONE SIZE';
  const variant = product.variants.find(v => v.size === size) || product.variants[0];
  if (variant) {
    addItem(product, variant, quantity);
    toast.success('Added to cart!');
  }
};
```

**The fallback chain:**
1. Use the size the user selected (if any)
2. If no selection, use the first available size
3. If no sizes at all, use 'ONE SIZE'
4. Find the variant matching that size
5. If no variant found, use the first variant
6. Add to cart with the chosen quantity

### Size Guide Modal

```typescript
{showSizeGuide && (
  <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
       onClick={() => setShowSizeGuide(false)}>
    <div className="bg-white max-w-lg w-full p-8"
         onClick={(e) => e.stopPropagation()}>
      {/* Table with size measurements */}
    </div>
  </div>
)}
```

**Click-outside-to-close:**
- The outer div (full-screen overlay) closes when clicked
- The inner div calls `e.stopPropagation()` to prevent the click from
  reaching the overlay (so clicking INSIDE the modal doesn't close it)

---

## 11. Cart Page

**File:** `src/app/cart/page.tsx`

### Computing Prices

```typescript
const { items, removeItem, updateQuantity, getSubtotal, getTotal, discount, coupon, applyCoupon, removeCoupon } = useCartStore();
const subtotal = getSubtotal();
const total = getTotal();
const shipping = subtotal > 100000 ? 0 : 5000;
```

`getSubtotal()` and `getTotal()` are functions from the store that
computed values based on the current items.

### Coupon Code Logic

```typescript
const handleApplyCoupon = () => {
  if (couponCode.toUpperCase() === 'VORI20') {
    applyCoupon({
      id: 'c1',
      code: 'VORI20',
      type: 'percentage',
      value: 20,        // 20% off
      minPurchase: 0,
      maxUses: 100,
      currentUses: 0,
      expiresAt: '2026-12-31',
      isActive: true,
    });
  } else {
    alert('Invalid coupon code');
  }
};
```

**Try it:** Enter "VORI20" in the coupon field and click Apply.
It gives 20% off your entire order.

### Empty Cart State

```typescript
{items.length === 0 ? (
  <div className="text-center py-20">
    <HiOutlineShoppingBag className="w-20 h-20 text-gray-200 mx-auto mb-6" />
    <h2 className="text-2xl font-heading mb-2">Your cart is empty</h2>
    <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
    <Link href="/fashion" className="btn-primary">Continue Shopping</Link>
  </div>
) : (
  // Show cart items
)}
```

Always handle the empty state — it provides a better user experience
than showing a blank page with just "0 items".

---

## 12. Checkout Page

**File:** `src/app/checkout/page.tsx`

### Multi-step Checkout Flow

```typescript
const [step, setStep] = useState<'shipping' | 'delivery' | 'payment' | 'success'>('shipping');
```

The checkout has 4 steps:
1. **Shipping** → Fill in delivery address
2. **Delivery** → Choose shipping method (Standard, Express, Free)
3. **Payment** → Pay with Paystack (simulated)
4. **Success** → Order confirmation

### Step Indicator

```typescriptx
{['shipping', 'delivery', 'payment'].map((s, i) => {
  const isActive = step === s.key;          // Current step
  const isComplete = indexOf(step) > i;     // Already completed
  return (
    <div>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
        isActive ? 'bg-black text-white' :   // Current: black circle
        isComplete ? 'bg-green-100 text-green-600' :  // Done: green check
        'bg-gray-100'                         // Future: gray circle
      }`}>
        {isComplete ? <HiOutlineCheckCircle /> : i + 1}
      </div>
    </div>
  );
})}
```

The visual step indicator shows:
- **Past steps:** Green checkmark
- **Current step:** Black circle with white number
- **Future steps:** Gray circle
- Connector lines between circles turn green when completed

### Form Validation

```typescript
const handleShippingSubmit = (e: React.FormEvent) => {
  e.preventDefault();     // Stop form from reloading the page
  if (!shippingInfo.email || !shippingInfo.phone || !shippingInfo.address) {
    toast.error('Please fill in all required fields');
    return;
  }
  setStep('delivery');
  window.scrollTo(0, 0);   // Scroll to top for next step
};
```

`e.preventDefault()` is crucial — without it, the form would submit
to the server and reload the page.

### Success Page

```typescript
if (step === 'success') {
  const orderRef = `VORI-${generateId().slice(0, 8).toUpperCase()}`;
  return (
    <div>
      <HiOutlineCheckCircle />  {/* Green checkmark icon */}
      <h1>Order Placed!</h1>
      <p>Order reference: {orderRef}</p>
      <Link href="/account">View My Orders</Link>
    </div>
  );
}
```

The success page shows a green checkmark, a friendly message,
and a unique order reference number.

---

## 13. Authentication Pages

### Login (`src/app/login/page.tsx`)

```typescript
const [email, setEmail] = useState('demo@vori.fashion');
const [password, setPassword] = useState('password123');

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  window.location.href = '/account';  // Simple redirect
};
```

**Pre-filled credentials:** The demo credentials are pre-filled so
you can just click "Sign In" to test the dashboard.

**Why `window.location.href` instead of `router.push`?**
- It's simpler for a demo
- Creates a full page navigation (not client-side)
- In production, you'd use NextAuth or Clerk for real authentication

### Register (`src/app/register/page.tsx`)

Same pattern as login but collects first name, last name, email, and password.

### Forgot Password (`src/app/forgot-password/page.tsx`)

```typescript
const [sent, setSent] = useState(false);
```

Has two states:
1. `sent = false` → Show the email form
2. `sent = true` → Show "Check Your Email" confirmation

This is called **conditional rendering** — different UI based on state.

### Reset Password (`src/app/reset-password/page.tsx`)

Simple form with new password and confirm password fields.

---

## 14. User Dashboard

**File:** `src/app/account/page.tsx`

### Tab Navigation

```typescript
type Tab = 'profile' | 'orders' | 'wishlist' | 'addresses' | 'settings';

const tabs = [
  { key: 'orders', label: 'Orders', icon: HiOutlineShoppingBag },
  { key: 'wishlist', label: 'Wishlist', icon: HiOutlineHeart },
  // ...
];
```

The active tab is tracked with `useState<Tab>('orders')`.
Clicking a tab button sets the active tab, which changes what
content is rendered below.

### Conditional Tab Content

```typescript
{activeTab === 'orders' && (
  <div>
    <h2>Order History</h2>
    {/* Order list */}
  </div>
)}

{activeTab === 'wishlist' && (
  <div>
    <h2>My Wishlist</h2>
    {wishlistItems.length === 0 ? (
      // Empty state
    ) : (
      // Product grid
    )}
  </div>
)}
```

**Pattern:** `{condition && <Component />}`
- If condition is true → render the component
- If false → render nothing
- Only the active tab's content is rendered

---

## 15. Admin Dashboard

**File:** `src/app/admin/page.tsx`

### Admin Sidebar

```typescript
<aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
  <div className="p-6 border-b border-white/10">
    <h1>VORI <span>Admin</span></h1>
  </div>
  <nav>
    {tabs.map((tab) => (
      <button onClick={() => setActiveTab(tab.key)}>
        <Icon /> {tab.label}
      </button>
    ))}
  </nav>
</aside>
```

Uses the `.admin-sidebar` CSS class which:
- Hides off-screen on mobile (`translateX(-100%)`)
- Shows on desktop (`@media min-width: 1024px`)
- Slides in when `.open` class is added

### Stats Cards

```typescript
const stats = [
  { label: 'Total Revenue', value: '₦2,450,000', change: '+12%' },
  { label: 'Total Orders', value: '156', change: '+8%' },
  // ...
];
```

Displayed in a 4-column grid. The change percentage shows growth trends.

### Product Table

```typescript
<tbody>
  {products.map((product) => (
    <tr key={product.id} className="hover:bg-gray-50">
      <td>
        <img src={product.images[0]?.url} alt="" />
        <span>{product.name}</span>
      </td>
      <td>{product.category}</td>
      <td>{formatPrice(product.basePrice)}</td>
      <td>
        <span className={stock > 20 ? 'text-green-600' : 'text-red-600'}>
          {stock} units
        </span>
      </td>
    </tr>
  ))}
</tbody>
```

**Stock color coding:**
- Green when stock > 20 (healthy inventory)
- Red when stock <= 20 (low inventory alert)

### Order Status Dropdown

```typescript
<select defaultValue={order.status}>
  {['pending', 'paid', 'processing', 'shipped', 'delivered'].map((s) => (
    <option value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
  ))}
</select>
```

The order status is a dropdown so admin can update it directly.

### Coupon Toggle Switch

```typescript
<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" defaultChecked={coupon.active} className="sr-only peer" />
  <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-black ..."></div>
</label>
```

**`sr-only`** = Screen Reader Only — hides the checkbox visually
but keeps it accessible to screen readers. The visual toggle
is created with CSS styling.
Tailwind's `peer` modifier: when the sibling checkbox is checked,
the div changes from gray to black.

---

## 16. Wishlist Page

**File:** `src/app/wishlist/page.tsx`

```typescript
const handleMoveToCart = (productId: string) => {
  const product = items.find(p => p.id === productId);
  if (product && product.variants.length > 0) {
    addItem(product, product.variants[0]);
    removeItem(productId);
    toast.success('Moved to cart!');
  }
};
```

**"Move to Cart" logic:**
1. Find the product in the wishlist
2. Add its first variant to the cart
3. Remove it from the wishlist
4. Show a success notification

**Optimistic update:** We remove from wishlist BEFORE the API call
would complete (since there's no API). This makes the UI feel instant.

---

## 17. Layout Components

### Header (`src/components/layout/Header.tsx`)

**Scrolled state detection:**
```typescript
useEffect(() => {
  const handleScroll = () => setScrolled(window.scrollY > 50);
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

When `window.scrollY > 50` (user scrolled past 50px):
- The header gains a white background and shadow
- On top of page, the header is transparent

**Mega Menu:**
```typescript
<div onMouseEnter={() => setShowMegaMenu(true)}
     onMouseLeave={() => setShowMegaMenu(false)}>
  <button>Categories</button>
  <AnimatePresence>
    {showMegaMenu && (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        className="absolute ..."
      >
        {/* Category links */}
      </motion.div>
    )}
  </AnimatePresence>
</div>
```

The mega menu slides down on hover with a Framer Motion animation.

### Footer (`src/components/layout/Footer.tsx`)

A standard site footer with:
- Newsletter signup form
- Brand description
- Navigation links (Shop, Help, Contact)
- Social media icons (Instagram, Twitter, YouTube, TikTok)
- Copyright and legal links
- "Powered by FaiTech" credit

### Mobile Menu (`src/components/layout/MobileMenu.tsx`)

```typescript
<motion.div
  initial={{ x: '-100%' }}     // Start off-screen left
  animate={{ x: 0 }}            // Slide in
  exit={{ x: '-100%' }}         // Slide out
  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
  className="fixed top-0 left-0 bottom-0 w-[300px] bg-white z-50"
>
```

**Spring animation:** Creates a natural, bouncy slide effect.
- `damping: 25` — How quickly it stops bouncing (lower = more bounce)
- `stiffness: 200` — How tight the spring is (higher = snappier)

### Cart Drawer (`src/components/cart/CartDrawer.tsx`)

```typescript
<motion.div
  initial={{ x: '100%' }}      // Start off-screen right
  animate={{ x: 0 }}            // Slide in from right
  exit={{ x: '100%' }}          // Slide out to right
>
```

Same pattern as mobile menu but slides from the RIGHT side.
Contains:
- Header with item count and close button
- Scrollable list of cart items with quantity controls
- Footer with subtotal, shipping, total, and checkout button

### Search Modal (`src/components/shared/SearchModal.tsx`)

**Real-time search:**
```typescript
useEffect(() => {
  if (query.length < 2) {
    if (results.length > 0) setResults([]);
    return;
  }
  const q = query.toLowerCase();
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||     // Search in name
      p.category.toLowerCase().includes(q) || // Search in category
      p.brand.toLowerCase().includes(q) ||    // Search in brand
      p.tags.some((t) => t.toLowerCase().includes(q))  // Search in tags
  );
  setResults(filtered.slice(0, 8));  // Show max 8 results
}, [query]);
```

The search filters products by checking if the query appears in:
- The product name
- The category name
- The brand name
- Any of the product tags

Results update as the user types (every keystroke triggers re-filtering).

---

## 18. ProductCard Component

**File:** `src/components/product/ProductCard.tsx`

### Component Props

```typescript
interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'small' | 'large';
}
```

The card accepts:
- `product` — The product data to display
- `variant` — Optional size variant (currently only 'default' is implemented)

### Hover Overlay

```typescriptx
<div className="product-image-wrapper">
  <img src={product.images[0]?.url} alt={product.name} />
  <div className="product-overlay" />   {/* Darkens image on hover */}

  {/* Badges */}
  <div className="absolute top-3 left-3">
    {product.isNew && <span>New</span>}
    {product.onSale && <span>-{discount}%</span>}
  </div>

  {/* Quick actions (visible on hover) */}
  <div className="product-actions">
    <button onClick={handleAddToCart}>Add to Cart</button>
    <button onClick={handleToggleWishlist}>
      <HiOutlineHeart />
    </button>
  </div>
</div>
```

**Badges** are positioned absolutely within the image wrapper.
They show "New" (white badge) or the discount percentage (gold badge).

**Quick actions** slide up from the bottom only on hover, using:
```css
.product-card .product-actions {
  opacity: 0;
  translateY: 1rem;       /* Start below the card */
}
.product-card:hover .product-actions {
  opacity: 1;
  translateY: 0;          /* Slide to original position */
}
```

### Stop Propogation for Buttons

```typescript
const handleAddToCart = (e: React.MouseEvent) => {
  e.preventDefault();    // Don't navigate to product page
  e.stopPropagation();  // Don't bubble up to parent link
  // ... add to cart
};
```

The entire card is wrapped in a `<Link>` that navigates to the product page.
But when clicking "Add to Cart" or the heart icon, we need to:
1. `e.preventDefault()` — Stop the link navigation
2. `e.stopPropagation()` — Stop the click from reaching the `<Link>` element

Without these, clicking the button would ALSO navigate to the product page.

---

## 19. Business Features Explained

### Inventory Tracking

Each variant has a `stock` number. The system:
- Shows "Out of Stock" when stock = 0 (size buttons get disabled)
- Colors stock levels in admin dashboard (green > 20, red ≤ 20)
- Uses variant stock for inventory management

### Delivery Fee Calculation

```typescript
const shipping = subtotal > 100000 ? 0 : 5000;
```
- Orders over ₦100,000 get FREE shipping
- Orders under ₦100,000 pay ₦5,000 delivery fee
- This is calculated in both the Cart page and Checkout

### Order Status Flow

```
pending → paid → processing → shipped → delivered
                    ↘ cancelled
```

Each status has a colored badge:
- pending: yellow
- paid: blue
- processing: purple
- shipped: indigo
- delivered: green
- cancelled: red

### Coupon System

Coupons can be:
- **Percentage:** e.g., 20% off (VORI20)
- **Fixed amount:** e.g., ₦5,000 off
- Have configurable: min purchase, max uses, expiry date

### SEO Optimization

```typescript
<meta name="description" content="Vori — Fashion Redefined..." />
<meta name="theme-color" content="#0A0A0A" />
<link rel="icon" href="/favicon.ico" />
<title>Vori — Fashion Redefined</title>
```

Each page has semantic HTML with proper heading hierarchy (h1 → h2 → h3).

### Image Optimization

- Images use `loading="lazy"` to defer off-screen image loading
- Images have `alt` text for accessibility
- CSS `object-cover` maintains aspect ratio while filling the container

---

## 20. Future Expansion

### Multi-Category Architecture

The data model is already prepared for expansion:

```typescript
export type CategoryType = 'fashion' | 'automobiles' | 'electronics' | 'beauty';
```

To add a new category (e.g., Automobiles):
1. Create `/src/app/automobiles/page.tsx` (shop page)
2. Create `/src/app/automobiles/[slug]/page.tsx` (product detail)
3. Add automobile products to the data with `categoryType: 'automobiles'`
4. The existing filter/sort/cart/checkout system works automatically

### Route Structure

```
/src/app/
  /fashion/         → Already built
  /automobiles/     → New route
  /electronics/     → New route
  /beauty/          → New route
```

Each category can have its own:
- Homepage section
- Shop page
- Product details
- Category-specific filters

### Database Schema (Future)

When migrating from mock data to a real database:

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY,
  category_type VARCHAR(50),  -- 'fashion', 'automobiles', etc.
  name TEXT,
  -- same fields as the Product interface
);

CREATE TABLE categories (
  id UUID PRIMARY KEY,
  type VARCHAR(50),           -- References category_type
  name TEXT,
  slug TEXT UNIQUE
);
```

### Premium Features Roadmap

1. **AI Recommendations** — Suggest products based on browsing history
2. **"Complete the Look"** — Show outfit combinations
3. **Size Guide by Brand** — Different brands have different sizing
4. **Delivery ETA** — Real-time delivery estimates
5. **Outfit Builder** — Drag-and-drop outfit creation
6. **Reviews & Ratings** — User-submitted product reviews with images

---

## Summary: Key React/Next.js Patterns Used

| Pattern | Where Used | Why |
|---------|-----------|-----|
| `'use client'` | All pages | Enables useState, useEffect, browser APIs |
| `useState` | Every page | Component-level state (form inputs, toggles) |
| `useEffect` | Hero, Layout, Search | Side effects (timers, scroll listeners, filtering) |
| `useMemo` | Shop page | Expensive computations (product filtering) |
| `useCallback` | SearchModal | Stable function references (resetSearch) |
| Zustand stores | Cart, Wishlist, UI | Global state shared across pages |
| Framer Motion | Layout, Menu, Cart | Page transitions, animations |
| Conditional rendering | All pages | `{condition && <Component/>}` pattern |
| Dynamic routes | `[slug]/page.tsx` | URL parameter-based content |
| Suspense | Shop page | Loading boundary for searchParams |
| Event propagation | ProductCard | `stopPropagation()` to prevent link clicks |
| CSS transitions | Hero, Cards | Hover effects, crossfade slides |
| Media queries | Admin sidebar | Responsive mobile/desktop layouts |

---

*Built with ❤️ by FaiTech*
*Use this guide to learn, build, and teach others how to create
full-stack e-commerce applications with Next.js.*