import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/products/productsSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";
import preferencesReducer from "../features/preferences/preferencesSlice";

import { actionLogger } from "./middleware";
import { loadState, saveState } from "./persistence";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
    preferences: preferencesReducer
  },

  preloadedState: loadState(),

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(actionLogger)
});

// Save selected data in localStorage
store.subscribe(() => {
  const state = store.getState();

  saveState({
    cart: state.cart,
    auth: state.auth,
    preferences: state.preferences
  });
});