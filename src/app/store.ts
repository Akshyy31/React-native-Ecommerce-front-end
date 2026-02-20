import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../redux/authSlice';
import productReducer from '../redux/product/productSlice';
import productDetailReducer from '../redux/product/productdetailSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    productDetail: productDetailReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
