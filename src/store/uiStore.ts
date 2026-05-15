import { create } from 'zustand';

type ViewMode = 'grid' | 'list';

interface UIStore {
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  isDarkMode: boolean;
  viewMode: ViewMode;
  recentlyViewed: string[];
  toggleSearch: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleDarkMode: () => void;
  setViewMode: (mode: ViewMode) => void;
  addRecentlyViewed: (productId: string) => void;
  isLoaded: boolean;
  setLoaded: () => void;
}

export const useUIStore = create<UIStore>((set, get) => ({
  isSearchOpen: false,
  isMobileMenuOpen: false,
  isDarkMode: false,
  viewMode: 'grid',
  recentlyViewed: [],
  isLoaded: false,

  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),

  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  setViewMode: (mode) => set({ viewMode: mode }),

  // IMPORTANT: addRecentlyViewed uses an Immer-like pattern with get()
  // to read current state and set() to update it.
  // It maintains a list of the last 10 viewed product IDs.
  addRecentlyViewed: (productId) => {
    const { recentlyViewed } = get();
    const filtered = recentlyViewed.filter((id) => id !== productId);
    set({ recentlyViewed: [productId, ...filtered].slice(0, 10) });
  },

  setLoaded: () => set({ isLoaded: true }),
}));