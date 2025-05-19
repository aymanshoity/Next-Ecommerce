import { combineReducers, configureStore } from "@reduxjs/toolkit";
import counterReducer from './features/counter/counterSlice'
import cartReducer from './features/cart/cartSlice'
import userReducer from './features/user/userSlice'
import logger from "./middlewares/logger";
import storage from "redux-persist/lib/storage";
import { persistStore, persistReducer } from "redux-persist";
import {
   FLUSH,
   REHYDRATE,
   PAUSE,
   PERSIST,
   PURGE,
   REGISTER,
} from "redux-persist";
import listenerMiddleware from "./middlewares/listener";
const rootReducer = combineReducers({
   counter: counterReducer,
   user: userReducer,
   cart: cartReducer,
})

const persistConfig = {
   key: 'Saas-Ecommerce',
   storage

}
const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
   reducer: persistedReducer,
   middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
         serializableCheck: {
            ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
         },
      }).concat(listenerMiddleware.middleware,logger),
})

let persistor: ReturnType<typeof persistStore> | undefined = undefined;
if (typeof window !== 'undefined') {
  persistor = persistStore(store);
}
export { persistor };
export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;