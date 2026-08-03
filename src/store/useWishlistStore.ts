import { create } from "zustand";

interface WishlistStore {
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  getWishlistCount: () => number;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  wishlistIds: ["prod-1", "prod-3"], // default demo items

  toggleWishlist: (productId) => {
    set((state) => {
      const exists = state.wishlistIds.includes(productId);
      if (exists) {
        return { wishlistIds: state.wishlistIds.filter((id) => id !== productId) };
      } else {
        return { wishlistIds: [...state.wishlistIds, productId] };
      }
    });
  },

  isInWishlist: (productId) => {
    return get().wishlistIds.includes(productId);
  },

  getWishlistCount: () => {
    return get().wishlistIds.length;
  },
}));
