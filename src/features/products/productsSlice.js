import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
  createSelector
} from "@reduxjs/toolkit";

// Normalize products
const productsAdapter = createEntityAdapter();

// Fetch products from Fake Store API
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {

    try {
      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      return await response.json();

    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({

  name: "products",

  initialState: productsAdapter.getInitialState({
    status: "idle",
    error: null,
    selectedProduct: null
  }),

  reducers: {

    selectProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },

    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
    }

  },

  extraReducers: (builder) => {

    builder

      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";

        productsAdapter.setAll(
          state,
          action.payload
        );
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";

        state.error = action.payload;
      });

  }

});

export const {
  selectProduct,
  clearSelectedProduct
} = productsSlice.actions;

export const productSelectors =
  productsAdapter.getSelectors(
    (state) => state.products
  );

export const selectAllProducts =
  productSelectors.selectAll;

export const selectProductById =
  productSelectors.selectById;

// Memoized selectors
export const selectCategories = createSelector(
  [selectAllProducts],
  (products) => [
    "All",
    ...new Set(products.map((p) => p.category))
  ]
);

export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.preferences.search,
    (state) => state.preferences.category,
    (state) => state.preferences.sort
  ],

  (products, search, category, sort) => {

    let result = products.filter((product) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (sort === "price-low") {
      result = [...result].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "price-high") {
      result = [...result].sort(
        (a, b) => b.price - a.price
      );
    }

    if (sort === "rating") {
      result = [...result].sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    }

    return result;
  }
);

export default productsSlice.reducer;