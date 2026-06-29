import axios, { AxiosInstance } from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_PUBLIC_BASE_API_URL ||
  '';


const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning':'true'
  },
});

// Separate instance for refresh to avoid interceptor loop
const refreshInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const tokenService = {
  refreshToken: async (refresh: string) => {
    try {
      const { data } = await refreshInstance.post("/auth/refresh", { refresh_token: refresh });
      localStorage.setItem("authToken", data.access_token)
      localStorage.setItem("refreshToken", data.refresh_token)
      return data
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message || "Could not fetch data. Please try again.";
      throw { message: errorMessage };
    }
  }
};


//  REQUEST INTERCEPTOR

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


//  RESPONSE INTERCEPTOR

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const refreshToken = localStorage.getItem("refreshToken")
    if (error.response?.status === 401 && refreshToken) {
      try {
        await tokenService.refreshToken(refreshToken);
        return axiosInstance.request(error.config);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export { refreshInstance };
export default axiosInstance;

