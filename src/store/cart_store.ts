import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';


type cartItem = {
   id: string,
   name: string,
   price: number,
   quantity: number,
   vat: number,
   discount: number,


}

type DeliveryMethod = 'inside_state' | 'outside_state' | 'in_store_pickup';

type totalCartCalculation = {
   totalPrice: number,
   single_product_totalVat: number,
   product_totalVat: number,
   single_product_totalDiscount: number,
   product_totalDiscount: number,
   product_sum_without_delivery_charge: number,
   product_sum_with_delivery_charge: number,

}

type CartStore = {
   cart: cartItem[],
   deliveryMethod: DeliveryMethod,
   setDeliveryMethod: (method: DeliveryMethod) => void,
   calculationResult: totalCartCalculation | null,
   addToCart: (item: cartItem) => void,
   removeFromCart: (id: string) => void,
   incrementCartItem: (id: string) => void,
   decrementCartItem: (id: string) => void,
   clearCart: () => void,
   getTotalPrice: () => number,
   calculation: () => void,
}

export const useCartStore = create(subscribeWithSelector(persist
   <CartStore>((set, get) =>
   (
      {
         cart: [],
         deliveryMethod: 'in_store_pickup' as DeliveryMethod,
         setDeliveryMethod: (method) => set({ deliveryMethod: method }),
         calculationResult: null,
         addToCart: (item) => {
            const state = get();
            const existingItem = state.cart.find((cartItem) => cartItem.id === item.id);

            if (existingItem) {
               set({
                  cart: state.cart.map((i) =>
                     i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
                  )
               });
            } else {
               set({ cart: [item, ...state.cart] });
            }

            get().calculation();
         },
         removeFromCart: (id) => set((state) => {
            return { cart: state.cart.filter((item) => item.id !== id) }
         }),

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
         getTotalPrice: () => get().cart.reduce((total, item) => total + (item.quantity * item.price), 0),
         calculation: () => {
            const cart = get().cart;
            const delivery_method = get().deliveryMethod;
            const totalPrice = parseFloat((cart.reduce((total, item) => total + (item.quantity * item.price), 0)).toFixed(2));
            const single_product_totalVat = parseFloat((cart.reduce((total, item) => total + (item.quantity * item.price - (item.quantity * item.price / (1 + 7.5 / 100))), 0)).toFixed(2));
            const product_totalVat = parseFloat((totalPrice - (totalPrice / (1 + 7.5 / 100))).toFixed(2))
            const single_product_totalDiscount = parseFloat((cart.reduce((total, item) => total + (item.quantity * item.price * 0.1), 0)).toFixed(2));
            const product_totalDiscount = parseFloat((totalPrice * 0.1).toFixed(2));

            const deliveryCost = {
               inside_state: 80,
               outside_state: 200,
               in_store_pickup: 0,
            }[delivery_method]
            const product_sum_without_delivery_charge = parseFloat((totalPrice - single_product_totalDiscount + single_product_totalVat).toFixed(2));
            const product_sum_with_delivery_charge = parseFloat((totalPrice - single_product_totalDiscount + single_product_totalVat + deliveryCost).toFixed(2));


            const result: totalCartCalculation = { totalPrice, single_product_totalVat, product_totalVat, single_product_totalDiscount, product_totalDiscount, product_sum_without_delivery_charge, product_sum_with_delivery_charge };
            set({ calculationResult: result })
         }

      }

   ), {
      name: 'cart-storage'
   }

   )
))

useCartStore.subscribe(
   (state) => state.cart,
   () => useCartStore.getState().calculation()
)




