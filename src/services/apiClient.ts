import apiClient from './axiosInstance';

export const apiRequest = async <T>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  endpoint: string,
  data?: any
): Promise<T> => {
  const response = await apiClient({
    method,
    url: endpoint,
    data,
  });

  return response.data;
};
