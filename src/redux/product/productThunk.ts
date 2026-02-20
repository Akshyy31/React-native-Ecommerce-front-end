import { createAsyncThunk } from '@reduxjs/toolkit';

import { API } from '../../services/api';
import { Product } from './productTypes';


interface ProductFilters {
  search?: string;
  category?: string;
}

export const getProducts = createAsyncThunk<
  Product[],
  ProductFilters,
  { rejectValue: string }
>('products/getProducts', async (filters, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams();

    if (filters?.search) {
      query.append("search", filters.search);
    }

    if (filters?.category) {
      query.append("category", filters.category);
    }

    const response = await API.get(`/products/?${query.toString()}`);
    return response.data.results;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});


export const createProduct = createAsyncThunk<
  Product,
  FormData,
  { rejectValue: any }
>('products/createProduct', async (formData, { rejectWithValue }) => {
  try {
    const response = await API.post(
      '/seller/products/create/',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return response.data;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data || 'Failed to create product'
    );
  }
});