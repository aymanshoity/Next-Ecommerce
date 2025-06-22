import { combineReducers, configureStore } from "@reduxjs/toolkit";
import counterReducer from './features/counter/counterSlice'
import cartReducer from './features/cart/cartSlice'
import wishListReducer from './features/wishList/wishListSlice'
import userReducer from './features/user/userSlice'
import logger from "./middlewares/logger";
import storage from "redux-persist/lib/storage";
import { persistStore, persistReducer } from "redux-persist";
import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import listenerMiddleware from "./middlewares/listener";
import createWebStorage from "redux-persist/lib/storage/createWebStorage";
import { createNoopStorage } from "./noopStorage";
import thunk from 'redux-thunk';
const rootReducer = combineReducers({
   counter: counterReducer,
   user: userReducer,
   cart: cartReducer,
   wishList: wishListReducer
})

const persistConfig = {
   key: 'Saas-Ecommerce',
   version: 1,
   storage: typeof window !== 'undefined' ? createWebStorage("local") : createNoopStorage(),
   whitelist: ['counter','cart', 'wishList', 'user'],
}
const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
   reducer: persistedReducer,
   middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
         serializableCheck: {
            ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
         },
      }).concat(listenerMiddleware.middleware, logger),
})



let persist: ReturnType<typeof persistStore> | undefined = undefined;

if (typeof window !== 'undefined') {
  persist = persistStore(store);
}

export { persist };
export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;