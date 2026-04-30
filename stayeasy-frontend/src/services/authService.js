import axiosInstance from '../api/axiosInstance';

export const loginUser = async (payload) => {
  const response = await axiosInstance.post('/auth/login', payload);
  return response.data;
};

export const signupUser = async (payload) => {
  const response = await axiosInstance.post('/auth/signup', payload);
  return response.data;
};

export const getProfile = async () => {
  const response = await axiosInstance.get('/users/profile');
  return response.data;
};

export const sendOtp = async (payload) => {
  const response = await axiosInstance.post('/auth/otp/send', payload);
  return response.data;
};

export const resendOtp = async (payload) => {
  const response = await axiosInstance.post('/auth/otp/resend', payload);
  return response.data;
};

export const verifyOtp = async (payload) => {
  const response = await axiosInstance.post('/auth/otp/verify', payload);
  return response.data;
};
