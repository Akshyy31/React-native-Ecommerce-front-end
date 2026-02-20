import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { ProductDetail } from './productdetailType';
import { API } from '../../services/api';

export const getProductDetail = createAsyncThunk<
  ProductDetail,
  number,
  { rejectValue: string }
>('products/getProductDetail', async (id, { rejectWithValue }) => {
  try {
    const response = await API.get(`/product/detail/${id}/`);
    return response.data;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});
