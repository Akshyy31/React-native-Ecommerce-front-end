import { API } from './api';

export const addToCartApi = async (productId: number, quantity: number) => {
  const response = await API.post('/products/cart/add/', {
    product_id: productId,
    quantity: quantity,
  });

  return response.data;
};

export const getCartApi = async () => {
  const response = await API.get('/cart/items/');
  return response.data;
};

export const updateCartItemApi = async (itemId: number, quantity: number) => {
  const response = await API.patch(`/cart/items/${itemId}/`, { quantity });

  return response.data;
};

export const checkoutApi = async (data: any) => {
  const response = await API.post('/checkout/', data);
  return response.data;
};