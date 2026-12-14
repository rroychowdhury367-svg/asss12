import {
  createSlice,
  createSelector
} from "@reduxjs/toolkit";

const cartSlice = createSlice({

  name: "cart",

  initialState: {
    items: [],
    discountCode: ""
  },

  reducers: {

    addToCart: (state, action) => {

      const product = action.payload;

      const existing = state.items.find(
        (item) => item.id === product.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1
        });
      }

    },

    updateQuantity: (state, action) => {

      const { id, quantity } = action.payload;

      const item = state.items.find(
        (item) => item.id === id
      );

      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            (item) => item.id !== id
          );
        } else {
          item.quantity = quantity;
        }
      }

    },

    removeFromCart: (state, action) => {

      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );

    },

    clearCart: (state) => {
      state.items = [];
      state.discountCode = "";
    },

    setDiscountCode: (state, action) => {
      state.discountCode = action.payload;
    }

  }

});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  setDiscountCode
} = cartSlice.actions;

export default cartSlice.reducer;

// Selectors

export const selectCartItems = (state) =>
  state.cart.items;

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.quantity,
      0
    )
);

export const selectSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    )
);

export const selectDiscount = createSelector(
  [
    selectSubtotal,
    (state) => state.cart.discountCode
  ],
  (subtotal, code) =>
    code.trim().toUpperCase() === "SAVE10"
      ? subtotal * 0.10
      : 0
);

export const selectTax = createSelector(
  [selectSubtotal, selectDiscount],
  (subtotal, discount) =>
    (subtotal - discount) * 0.05
);

export const selectCartTotal = createSelector(
  [
    selectSubtotal,
    selectDiscount,
    selectTax
  ],
  (subtotal, discount, tax) =>
    subtotal - discount + tax
);