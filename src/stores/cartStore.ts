import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import type { CartItem, CartStore, Product } from "@/types";

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product: Product, quantity = 1) => {
        let wasExisting = false;

        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === product.id
          );

          wasExisting = !!existing;

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }

          const newItem: CartItem = {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            quantity,
            weight: product.weight,
            images: product.images,
          };

          return { items: [...state.items, newItem] };
        });

        // Notifications plus sympas et variées
        const messages = {
          new: [
            `✕ ${product.name} a rejoint le panier`,
            `⚠ ${product.name} — maintenant en sécurité`,
            `💀 ${product.name} — c'est du sérieux`,
          ],
          existing: [
            `✕ ${quantity}x ${product.name} (quantité augmentée)`,
            `⚠ ${product.name} veut plus d'amis`,
            `💀 Vous êtes fan, c'est évident`,
          ],
        };

        const type = wasExisting ? "existing" : "new";
        const message =
          messages[type][Math.floor(Math.random() * messages[type].length)];

        toast(message, {
          description: `${quantity}x — ${(product.price * quantity).toFixed(2)}€`,
        });
      },

      removeItem: (productId: number) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },

      updateQuantity: (productId: number, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
      },
    }),
    {
      name: "hs-jerky-cart", // clé localStorage
    }
  )
);
