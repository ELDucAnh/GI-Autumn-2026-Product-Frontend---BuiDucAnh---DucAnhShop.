import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  
  addToCart: (product, color, size, quantity) => {
    set((state) => {
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === product.id && item.color.name === color.name && item.size === size
      );

      if (existingItemIndex !== -1) {
        // Item exists, increase quantity up to stock limit
        const existingItem = state.items[existingItemIndex];
        const newQuantity = Math.min(existingItem.quantity + quantity, color.stock);
        
        const newItems = [...state.items];
        newItems[existingItemIndex] = {
          ...existingItem,
          quantity: newQuantity
        };
        return { items: newItems };
      } else {
        // New item
        return {
          items: [...state.items, { product, color, size, quantity }]
        };
      }
    });
  },

  updateQuantity: (productId, colorName, size, newQuantity) => {
    set((state) => ({
      items: state.items.map(item => {
        if (item.product.id === productId && item.color.name === colorName && item.size === size) {
          // Ensure quantity doesn't exceed stock
          const validQuantity = Math.min(Math.max(1, newQuantity), item.color.stock);
          return { ...item, quantity: validQuantity };
        }
        return item;
      })
    }));
  },

  removeFromCart: (productId, colorName, size) => {
    set((state) => ({
      items: state.items.filter(item => 
        !(item.product.id === productId && item.color.name === colorName && item.size === size)
      )
    }));
  },

  clearCart: () => set({ items: [] }),

  getTotalPrice: () => {
    const { items } = get();
    return items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  },
  
  getTotalItems: () => {
    const { items } = get();
    return items.reduce((total, item) => total + item.quantity, 0);
  }
}));
