import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async (_, api) => {
    try {
      const res = await axios.get("https://dummyjson.com/products");
      return res.data.products;
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      return api.rejectWithValue(
        err.response?.data?.message || "Product fetching failed.",
      );
    }
  },
);

interface ProductState {
  products: any[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error during product fetch";
      });
  },
});

export default productSlice.reducer;
