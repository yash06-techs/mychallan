// src/api/auth.service.ts
import { toast } from 'react-toastify';
import apiClient from './axiosInstance';

export const setAuthToken = (token: string) => {
  localStorage.setItem('authToken', token);
};

export const clearAuthToken = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('refreshToken');
};

export const loginAndGetOTP = async (phoneNumber: string) => {
  const { data } = await apiClient.post('/auth/login', {
    phone_number: phoneNumber,
  });

  const otp =
    data.otp || data.OTP || data.otp_code || data.debug_otp;
  if (!otp) {
    throw new Error('OTP not returned from backend');
  }
  return {
    otp,
    token: data.token ?? `temp_${phoneNumber}_${Date.now()}`,
  };
};

export const verifyOTPWithBackend = async (
  otp: string,
  phoneNumber: string,
  token?: string
) => {
  const body: any = { otp, phone_number: phoneNumber };
  if (token && !token.startsWith('temp_')) body.token = token;

  const { data } = await apiClient.post('/auth/verify', body);

  if (!data.access_token) {
    throw new Error('Access token missing');
  }

  setAuthToken(data.access_token);

  if (data.refresh_token) {
    localStorage.setItem('refreshToken', data.refresh_token);
  }
  return data;
};

export const logout = async () => {
  const { data } = await apiClient.post('/auth/logout', {
    refresh_token: localStorage.getItem('refreshToken')
  });
  if (data.message === "Logged out successfully") {
    clearAuthToken();
    toast.success(data.message || "Logged out successfully");
  } else {
    toast.error(data.message || "Failed to logout");
  }
};

