import { create } from 'zustand';
import { persist } from 'zustand/middleware';


type cartItem = {
   id: string,
   name: string,
   price: number,
   quantity: number,

}

type CartStore = {
   cart: cartItem[],
   addToCart: (item: cartItem) => void,
   removeFromCart: (id: string) => void,
   incrementCartItem: (id: string) => void,
   decrementCartItem: (id: string) => void,
   clearCart: () => void,
   getTotalPrice: () => number
}

export const useCartStore = create(persist
   <CartStore>((set, get) => (
      {
         cart: [
          
         ],
         addToCart: (item) => set((state) => {
            const existingItem = state.cart.find((cartItem) => cartItem.id === item.id)
            if (existingItem) {
               return {
                  cart: state.cart.map((i) =>
                     i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i)
               };
            }
            return { cart: [item, ...state.cart] }
         }),
         removeFromCart: (id) => set((state) => ({
            cart: state.cart.filter((item) => item.id !== id)
         })),
         incrementCartItem: (id) => set((state) => ({
            cart: state.cart.map(item =>
               item.id === id && item.quantity >= 1 ? { ...item, quantity: item.quantity + 1 } : item
            )
         })),
         decrementCartItem: (id) => set((state) => ({
            cart: state.cart.map(item =>
               item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
            )
         })),
         clearCart: () => set({ cart: [] }),
         getTotalPrice: () => get().cart.reduce((total, item) => total + item.quantity * item.price, 0)
      }

   ), {
      name: 'cart-storage'
   }

   )
)





