import { describe, it, expect } from "vitest";

import reducer, {
  addToCart,
  updateQuantity,
  removeFromCart,
  selectSubtotal
} from "./cartSlice";

describe("Cart Reducer Testing", () => {

  it("should add a product to cart", () => {

    const product = {
      id: 1,
      title: "Test Product",
      price: 10,
      image: "test.png"
    };

    const state = reducer(
      undefined,
      addToCart(product)
    );

    expect(state.items.length).toBe(1);

  });

  it("should update product quantity", () => {

    const product = {
      id: 1,
      title: "Test Product",
      price: 10,
      image: "test.png"
    };

    let state = reducer(
      undefined,
      addToCart(product)
    );

    state = reducer(
      state,
      updateQuantity({
        id: 1,
        quantity: 3
      })
    );

    expect(state.items[0].quantity).toBe(3);

  });

  it("should remove product", () => {

    const product = {
      id: 1,
      title: "Test Product",
      price: 10,
      image: "test.png"
    };

    let state = reducer(
      undefined,
      addToCart(product)
    );

    state = reducer(
      state,
      removeFromCart(1)
    );

    expect(state.items.length).toBe(0);

  });

  it("should calculate subtotal", () => {

    const state = {
      cart: {
        items: [
          {
            id: 1,
            price: 12,
            quantity: 2
          }
        ],
        discountCode: ""
      }
    };

    expect(selectSubtotal(state)).toBe(24);

  });

});