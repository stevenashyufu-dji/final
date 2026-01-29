import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
}

export interface CartStore {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'quantity'>) => void;
    removeItem: (id: number) => void;
    clearCart: () => void;
    getFormattedTotalPrice: () => string;
}

export const useCart = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (data) => {
                const currentItems = get().items;
                const existingItem = currentItems.find((item) => item.id === data.id);

                if (existingItem) {
                    set({
                        items: currentItems.map((item) =>
                            item.id === data.id ? { ...item, quantity: item.quantity + 1 } : item
                        ),
                    });
                } else {
                    set({ items: [...currentItems, { ...data, quantity: 1 }] });
                }
            },
            removeItem: (id: number) => {
                set({ items: get().items.filter((item) => item.id !== id) });
            },
            clearCart: () => set({ items: [] }),
            getFormattedTotalPrice: () => {
                const total = get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
                return `$${total.toFixed(2)}`;
            }
        }),
        {
            name: 'cart-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
