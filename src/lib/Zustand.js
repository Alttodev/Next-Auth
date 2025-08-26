import Cookies from 'js-cookie';
import { create } from 'zustand'

export const useZustandPopup = create((set) => ({
  isOpen:false,
  openModal: () => set({ isOpen: true }),
  closeModal: () => set({ isOpen: false }),
}))


export const useZustandPasswordEye = create((set) => ({
  isOpen:false,
  openEye: () => set({ isOpen: true }),
  closeEye: () => set({ isOpen: false }),
  toggleEye: () => set((state) => ({ isOpen: !state.isOpen })),
}))


// Cart Cookies
export const useZustandCart = create((set) => ({
  cartCount: parseInt(Cookies.get('cartCount') || '0', 10),

  addToCart: () =>
    set((state) => {
      const newCount = state.cartCount + 1;
      Cookies.set('cartCount', String(newCount), { expires: 7 });
      return { cartCount: newCount };
    }),

  removeFromCart: () =>
    set((state) => {
      const newCount = Math.max(0, state.cartCount - 1);
      Cookies.set('cartCount', String(newCount), { expires: 7 });
      return { cartCount: newCount };
    }),

  clearCart: () => {
    Cookies.remove('cartCount');
    set({ cartCount: 0 });
  },
}));


export const useZustandPrice = create((set) => ({
  selectedProduct: null,
  setProduct: (product) => set({ selectedProduct: product })
}))





