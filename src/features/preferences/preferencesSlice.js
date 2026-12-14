import { createSlice } from "@reduxjs/toolkit";

const preferencesSlice = createSlice({

  name: "preferences",

  initialState: {
    search: "",
    category: "All",
    sort: "default"
  },

  reducers: {

    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setSort: (state, action) => {
      state.sort = action.payload;
    }

  }

});

export const {
  setSearch,
  setCategory,
  setSort
} = preferencesSlice.actions;

export default preferencesSlice.reducer;