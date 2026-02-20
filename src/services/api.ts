import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export const API = axios.create({
  baseURL: 'http://10.0.2.2:8000/api',
});


API.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('access');

  console.log('TOKEN FROM STORAGE:', token);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  console.log('HEADERS:', config.headers);

  return config;
});


