// src/api/payment.service.ts
import apiClient from './axiosInstance';

export const createPaymentOrder = async (challanId: string[], amount: number, uuid: string) => {
  const { data } = await apiClient.post('/payment/create-order', {
    challan_ids: challanId,
    amount,
    idempotency_key: uuid
  });

  if (!data || !data.order_id) {
    throw new Error("Order creation failed or missing order_id");
  }

  return data; // contains razorpay order_id etc.
};

export const verifyPayment = async (
  razorpay_order_id: string,
  razorpay_payment_id: string,
  razorpay_signature: string
) => {
  const { data } = await apiClient.post('/payment/verify', {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  });

  if (!data || !data.status) {
    throw new Error("Payment verify failed or status missing");
  }

  return data;
};
