import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

// Simulate checkout API
export const placeOrder = createAsyncThunk(
  "orders/placeOrder",

  async (order, { rejectWithValue }) => {

    await new Promise((resolve) =>
      setTimeout(resolve, 1000)
    );

    if (!order.items.length) {
      return rejectWithValue("Your cart is empty");
    }

    return {
      ...order,
      id: "ORD-" + Date.now(),
      createdAt: new Date().toLocaleString(),
      status: "Confirmed"
    };

  }
);

const ordersSlice = createSlice({

  name: "orders",

  initialState: {
    history: [],
    status: "idle",
    error: null,
    latestOrder: null
  },

  reducers: {},

  extraReducers: (builder) => {

    builder

      .addCase(placeOrder.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(placeOrder.fulfilled, (state, action) => {

        state.status = "succeeded";

        state.latestOrder = action.payload;

        state.history.unshift(action.payload);

      })

      .addCase(placeOrder.rejected, (state, action) => {

        state.status = "failed";

        state.error = action.payload || action.error.message;

      });

  }

});

export default ordersSlice.reducer;