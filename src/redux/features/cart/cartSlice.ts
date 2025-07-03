import { createSlice, PayloadAction } from "@reduxjs/toolkit";
type cartItem = {
   id: number,
   name: string,
   price: number,
   variation:string,
   quantity: number,
   vat: number,
   discount: number,
   image:string,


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

type CartState = {
   cart: cartItem[],
   deliveryMethod: DeliveryMethod,
   calculationResult: totalCartCalculation | null,
}

const initialState: CartState = {
   cart: [],
   deliveryMethod: 'in_store_pickup',
   calculationResult: null,
}

const cartSlice = createSlice({
   name: 'cart',
   initialState,
   reducers: {
      // setup deliveryMethod
      setDeliveryMethod: (state, action: PayloadAction<DeliveryMethod>) => {
         state.deliveryMethod = action.payload;
      },
      // funtion for adding items  into cart
      addToCart: (state, action: PayloadAction<cartItem>) => {
         const existingItem = state.cart.find(cart_item => String(cart_item.id) === String(action.payload.id))
         if (existingItem) {
            state.cart = state.cart.map(item => String(item.id) === String(action.payload.id) ? { ...item, quantity: item.quantity + action.payload.quantity } : item)
         } else {
            state.cart = [...state.cart, action.payload];
         }
         cartSlice.caseReducers.calculation(state);
      },
      // functions for single item removing from the cart

      removeItemFromCart: (state, action: PayloadAction<cartItem>) => {
         state.cart = state.cart.filter(item => String(item.id) !== String(action.payload.id));
         cartSlice.caseReducers.calculation(state);
      },
      // function for clearing all items from the cart
      clearCart: (state) => {
         state.cart = []
            ;
         cartSlice.caseReducers.calculation(state);
      },
      // functions for incrementing the cart item
      incrementCartItem: (state, action: PayloadAction<cartItem>) => {
         state.cart = state.cart.map(item => (item.id === action.payload.id && item.quantity >= 1) ? { ...item, quantity: item.quantity + 1 } : item)
         cartSlice.caseReducers.calculation(state);
      },
      // functions for decrementing the cart item
      decrementCartItem: (state, action: PayloadAction<cartItem>) => {
         state.cart = state.cart.map(item => (item.id === action.payload.id && item.quantity > 1) ? { ...item, quantity: item.quantity - 1 } : item)
         cartSlice.caseReducers.calculation(state);
      },
      // replace the cart item
       replaceCart: (state, action: PayloadAction<cartItem[]>) => {
         state.cart = action.payload;
         cartSlice.caseReducers.calculation(state);
      },
      // functions for calculation
      calculation: (state) => {
         const cart = state.cart;
         const totalPrice = parseFloat(
            cart?.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
         );
         const single_product_totalVat = parseFloat(
            cart?.reduce((sum, item) =>
               sum + (item.quantity * item.price - (item.quantity * item.price / (1 + 7.5 / 100)))
               , 0).toFixed(2)
         );
         const product_totalVat = parseFloat((totalPrice - totalPrice / (1 + 7.5 / 100)).toFixed(2));
         const single_product_totalDiscount = parseFloat(
            cart.reduce((sum, item) => sum + item.quantity * item.price * 0.1, 0).toFixed(2)
         );
         const product_totalDiscount = parseFloat((totalPrice * 0.1).toFixed(2));

         const deliveryCost = {
            inside_state: 80,
            outside_state: 200,
            in_store_pickup: 0,
         }[state.deliveryMethod];

         const product_sum_without_delivery_charge = parseFloat(
            (totalPrice - single_product_totalDiscount + single_product_totalVat).toFixed(2)
         );
         const product_sum_with_delivery_charge = parseFloat(
            (product_sum_without_delivery_charge + deliveryCost).toFixed(2)
         );
         state.calculationResult = {
            totalPrice,
            single_product_totalVat,
            product_totalVat,
            single_product_totalDiscount,
            product_totalDiscount,
            product_sum_without_delivery_charge,
            product_sum_with_delivery_charge,
         };

      }
      // functions for coupon discount calculation

   }
});



export const {
   addToCart,
   removeItemFromCart,
   clearCart,
   incrementCartItem,
   decrementCartItem,
   setDeliveryMethod,
   replaceCart,
   calculation
} = cartSlice.actions;
export default cartSlice.reducer;
export type { cartItem, DeliveryMethod, totalCartCalculation };
