import { createSlice, PayloadAction } from "@reduxjs/toolkit";
type cartItem = {
   id: number,
   name: string,
   price: number,
   variation: string,
   quantity: number,
   is_vat_included: boolean,
   vat: number,
   discount: number,
   image: string,


}

type DeliveryMethod = string;
// type DeliveryMethod = 'inside_state' | 'outside_state' | 'in_store_pickup';

type totalCartCalculation = {
   subTotalPrice: number,
   totalExcludedVat: number,
   totalIncludedVat: number,
   subtotal_withVAT: number,
   productTotalDiscount: number,
   couponDiscount: number,
   couponDiscount_productTotalDiscount:number,
   subtotal_withVAT_withDiscount: number,
   deliveryCharge: number,
   subtotal_withVAT_withDiscount_withDeliveryCharge: number,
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
         // console.log(state.deliveryMethod)
         cartSlice.caseReducers.calculation(state);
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
         let subTotalPrice = 0
         let totalExcludedVat = 0
         let totalIncludedVat = 0
         let subtotal_withVAT = 0
         let productTotalDiscount = 0
         let couponDiscount = 0
         let couponDiscount_productTotalDiscount = 0
         let subtotal_withVAT_withDiscount = 0
         let deliveryCharge = 200
         let subtotal_withVAT_withDiscount_withDeliveryCharge = 0




         const cart = state.cart;
         subTotalPrice = parseFloat(
            cart?.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
         );
         cart?.map((item, index) => {
            if (!item.is_vat_included) {
               totalExcludedVat = parseFloat((totalExcludedVat + (item.quantity * item.price - (item.quantity * item.price / (1 + 7.5 / 100)))).toFixed(2))
            }
            if (item.is_vat_included) {
               totalIncludedVat = parseFloat((totalIncludedVat + (item.quantity * item.price - (item.quantity * item.price / (1 + 7.5 / 100)))).toFixed(2))
            }
         })
         // console.log(totalExcludedVat)
         subtotal_withVAT = totalExcludedVat + subTotalPrice;

         // const single_product_Vat = parseFloat(
         //    cart?.reduce((sum, item) =>
         //       sum + (item.quantity * item.price - (item.quantity * item.price / (1 + 7.5 / 100)))
         //       , 0).toFixed(2)
         // );
         // const single_product_totalVat = parseFloat(
         //    cart?.reduce((sum, item) =>
         //       sum + (item.quantity * item.price - (item.quantity * item.price / (1 + 7.5 / 100)))
         //       , 0).toFixed(2)
         // );
        
         productTotalDiscount = parseFloat(
            cart.reduce((sum, item) => sum + item.quantity * item.price * item?.discount/100, 0).toFixed(2)
         );
         subtotal_withVAT_withDiscount = parseFloat(
            (subtotal_withVAT-(couponDiscount+productTotalDiscount)).toFixed(2)
         );

         const deliveryCost = {
            inside_state: 200,
            outside_state: 300,
            in_store_pickup: 0,
         }[state.deliveryMethod] ?? 80;
         
         deliveryCharge = deliveryCost;
         // console.log(deliveryCharge)
         subtotal_withVAT_withDiscount_withDeliveryCharge = parseFloat(
            (subtotal_withVAT_withDiscount+deliveryCharge).toFixed(2)
         );
         
         state.calculationResult = {
            subTotalPrice,
            totalExcludedVat,
            totalIncludedVat,
            subtotal_withVAT,
            productTotalDiscount,
            couponDiscount,
            couponDiscount_productTotalDiscount,
            subtotal_withVAT_withDiscount,
            deliveryCharge,
            subtotal_withVAT_withDiscount_withDeliveryCharge,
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
