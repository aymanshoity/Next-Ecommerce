import { createListenerMiddleware, AnyAction } from "@reduxjs/toolkit";
import { calculation } from "../features/cart/cartSlice";

const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  predicate: (action: AnyAction) => action.type === 'persist/REHYDRATE',
  effect: async (action: AnyAction, listenerApi) => {
    const cart = action.payload?.cart;

    // 🔍 DEBUG: Log the rehydrated cart state
    console.log("🚚 Rehydrated cart from persist:", cart);

    if (cart && cart.cart?.length > 0) {
      // You could also validate or sanitize cart items here if needed
      setTimeout(() => {
        listenerApi.dispatch(calculation());
      }, 100);
    }
  },
});

export default listenerMiddleware;
