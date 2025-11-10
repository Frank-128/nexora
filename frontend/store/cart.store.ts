import { addProductToCart, removeFromCart } from "@/actions/cart";
import { create } from "zustand";

interface ProductType {
  id: string;
  name:string;
  image:string;
  price:number;
  quantity: number;
}

interface CartState {
  cart: ProductType[];
  addToCart: (item: ProductType) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const useCart = create<CartState>((set, get) => ({
  cart: [],

  addToCart: (item) => {
    set((state) => {
      const existing = state.cart.find((i) => i.id === item.id);

      if (existing) {
        return {
          cart: state.cart.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
          ),
        };
      }

      return { cart: [...state.cart, item] };
    });
    addProductToCart({productId:item.id,qty:item.quantity});
  },

  removeFromCart: (id) =>{

    set((state) => ({
      cart: state.cart.filter((i) => i.id !== id),
    }));

    removeFromCart(id);

  },

  updateQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((i) => (i.id === id ? { ...i, quantity } : i)),
    })),

  clearCart: () => set({ cart: [] }),
}));

export default useCart;
