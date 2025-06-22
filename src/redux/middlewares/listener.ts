import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { calculation } from "../features/cart/cartSlice";

const listenerMiddleware = createListenerMiddleware();

// listenerMiddleware.startListening({
//   predicate: (action) => action.type === 'persist/REHYDRATE',
//   effect: async (action, api) => {
//     api.dispatch(calculation());
//   },
// });



listenerMiddleware.startListening({
  predicate: (action) => action.type === 'persist/REHYDRATE',
  effect: async (action, listenerApi) => {
    // Only calculate if cart exists in rehydrated state
    if (action.payload?.cart) {
      // Debounce to prevent multiple calculations
      setTimeout(() => {
        listenerApi.dispatch(calculation());
      }, 100);
    }
  },
});

export default listenerMiddleware;