import { createSlice } from '@reduxjs/toolkit';
import { ProductDetail } from './productdetailType';
import { getProductDetail } from './productdetailThunk';


interface ProductDetailState {
  product: ProductDetail | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProductDetailState = {
  product: null,
  loading: false,
  error: null,
};

const productDetailSlice = createSlice({
  name: 'productDetail',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getProductDetail.pending, state => {
        state.loading = true;
      })
      .addCase(getProductDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(getProductDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Error';
      });
  },
});

export default productDetailSlice.reducer;
