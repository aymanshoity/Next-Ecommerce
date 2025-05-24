import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { calculation } from "../features/cart/cartSlice";

const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  predicate: (action) => action.type === 'persist/REHYDRATE',
  effect: async (action, api) => {
    api.dispatch(calculation());
  },
});

export default listenerMiddleware;
