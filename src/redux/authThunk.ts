import { createAsyncThunk } from '@reduxjs/toolkit';
import { LoginPayload } from './authType';
import { API } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (data: LoginPayload, { rejectWithValue }) => {
    try {
      const response = await API.post('/auth/login/', data);

      const { access, refresh, user } = response.data;

      await AsyncStorage.setItem('access', access);
      await AsyncStorage.setItem('refresh', refresh);
      await AsyncStorage.setItem('user', JSON.stringify(user));

      return { access, user };
    } catch (error) {
      return rejectWithValue('Login failed');
    }
  },
);


export const initializeAuth = createAsyncThunk(
  'auth/initializeAuth',
  async (_, { rejectWithValue }) => {
    try {
      const access = await AsyncStorage.getItem('access');
      const user = await AsyncStorage.getItem('user');

      if (access && user) {
        return { access, user: JSON.parse(user) };
      }

      return null;
    } catch {
      return rejectWithValue('Initialization failed');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (
    data: any,
    { rejectWithValue }
  ) => {
    try {
      const endpoint =
        data.role === 'seller'
          ? '/auth/register/seller/'
          : '/auth/register/customer/';

      const response = await API.post(endpoint, data);

      return response.data;
    } catch (error: any) {
      console.log('REGISTER ERROR:', error.response?.data);
      return rejectWithValue(error.response?.data);
    }
  }
);

