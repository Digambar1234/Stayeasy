import axiosInstance from '../api/axiosInstance';

export const getFeaturedHotels = async () => {
  const response = await axiosInstance.get('/catalog/featured-hotels');
  return response.data;
};

export const getDestinations = async () => {
  const response = await axiosInstance.get('/catalog/destinations');
  return response.data;
};

export const getAmenities = async () => {
  const response = await axiosInstance.get('/catalog/amenities');
  return response.data;
};

export const searchHotels = async (params = {}) => {
  const response = await axiosInstance.get('/catalog/hotels', { params });
  return response.data;
};

export const getHotelById = async (id) => {
  const response = await axiosInstance.get(`/catalog/hotels/${id}`);
  return response.data;
};
