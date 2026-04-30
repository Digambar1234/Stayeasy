import axiosInstance from '../api/axiosInstance';

export const getCart = async () => {
  const response = await axiosInstance.get('/bookings/cart');
  return response.data;
};

export const addToCart = async (payload) => {
  const response = await axiosInstance.post('/bookings/cart/add', payload);
  return response.data;
};

export const removeCartItem = async (itemId) => {
  const response = await axiosInstance.delete(`/bookings/cart/${itemId}`);
  return response.data;
};

export const checkoutBooking = async () => {
  const response = await axiosInstance.post('/bookings/checkout');
  return response.data;
};

export const simulatePayment = async (payload) => {
  const response = await axiosInstance.post('/bookings/payment/simulate', payload);
  return response.data;
};
