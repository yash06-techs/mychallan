import { apiRequest } from './apiClient';

export interface SupportPayload {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  message: string;
}

export const sendSupportRequest = async (payload: SupportPayload) => {
  return apiRequest<any>('POST', '/support-us', payload);
};
