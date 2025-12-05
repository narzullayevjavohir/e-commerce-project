import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity?: number;
  liked?: boolean;
}

interface CartState {
  cart: Product[];
  favorites: number[];
  addToCart: (product: Product) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  toggleFavorite: (id: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
}

export const useCartStore = create(
  persist<CartState>(
    (set, get) => ({
      cart: [],
      favorites: [],

      addToCart: (product) =>
        set((state) => {
          const exists = state.cart.find((p) => p.id === product.id);
          if (exists) {
            return {
              cart: state.cart.map((p) =>
                p.id === product.id
                  ? { ...p, quantity: (p.quantity || 1) + 1 }
                  : p
              ),
            };
          }
          return { cart: [...state.cart, { ...product, quantity: 1 }] };
        }),

      increaseQuantity: (id: number) =>
        set((state) => ({
          cart: state.cart.map((p) =>
            p.id === id ? { ...p, quantity: (p.quantity || 1) + 1 } : p
          ),
        })),

      decreaseQuantity: (id: number) =>
        set((state) => ({
          cart: state.cart
            .map((p) =>
              p.id === id
                ? { ...p, quantity: Math.max((p.quantity || 1) - 1, 0) }
                : p
            )
            .filter((p) => p.quantity! > 0),
        })),

      toggleFavorite: (id: number) =>
        set((state) => {
          const isFav = state.favorites.includes(id);
          return {
            favorites: isFav
              ? state.favorites.filter((fid) => fid !== id)
              : [...state.favorites, id],
          };
        }),
      removeFromCart: (id: number) =>
        set((state) => ({
          cart: state.cart.filter((p) => p.id !== id),
        })),
      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
