import { create } from "zustand";

const useWishlist = create<{
  wishlist: string[];
  addToWishlist: (item: string) => void;
  removeFromWishlist: (item: string) => void;
}>((set, get) => ({
  wishlist: [],
  addToWishlist: (item) => {
    const unique = new Set(get().wishlist);
    unique.add(item);
    set({ wishlist: Array.from(unique) });
  },
  removeFromWishlist: (item) => {
    set({
      wishlist: get().wishlist.filter((x) => x !== item),
    });
  },
}));


export default useWishlist;
