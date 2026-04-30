import axiosInstance from '../api/axiosInstance';

export const getDashboardSummary = async () => {
  const response = await axiosInstance.get('/admin/dashboard/summary');
  return response.data;
};

export const getAllAdminBookings = async () => {
  const response = await axiosInstance.get('/admin/bookings');
  return response.data;
};

export const getRecentAdminBookings = async () => {
  const response = await axiosInstance.get('/admin/bookings/recent');
  return response.data;
};

export const updateAdminBookingStatus = async (id, payload) => {
  const response = await axiosInstance.put(`/admin/bookings/${id}/status`, payload);
  return response.data;
};

export const getRevenueReport = async () => {
  const response = await axiosInstance.get('/admin/reports/revenue');
  return response.data;
};

export const getCancellationReport = async () => {
  const response = await axiosInstance.get('/admin/reports/cancellations');
  return response.data;
};

export const getAllUsers = async () => {
  const response = await axiosInstance.get('/admin/users');
  return response.data;
};

export const updateUserStatus = async (id, payload) => {
  const response = await axiosInstance.put(`/admin/users/${id}/status`, payload);
  return response.data;
};

export const createHotel = async (payload) => {
  const response = await axiosInstance.post('/admin/hotels', payload);
  return response.data;
};

export const updateHotel = async (id, payload) => {
  const response = await axiosInstance.put(`/admin/hotels/${id}`, payload);
  return response.data;
};

export const deleteHotel = async (id) => {
  const response = await axiosInstance.delete(`/admin/hotels/${id}`);
  return response.data;
};

export const getHotels = async (params = {}) => {
  const response = await axiosInstance.get('/catalog/hotels', { params });
  return response.data;
};
