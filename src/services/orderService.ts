import { API } from './api';

export const getOrders = async () => {
  const res = await API.get('/orders/');
  return res.data;
};

export const getCategories = async () => {
  const res = await API.get('seller/categories/');
  return res.data;
};

export const getSellerProducts = async () => {
  const response = await API.get('seller/products/');
  return response.data;
};


export const getSellerProductDetail = async (id) => {
  const response = await API.get(`seller/products/${id}/`);
  return response.data;
};