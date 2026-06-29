import apiClient from "./axiosInstance";

export const fetchCoupons = async () => {
  const { data } = await apiClient.get("/coupons/");
  return data;
};

export const applyCoupon = async (payload: {
  coupon_id?: string | number;
  coupon_code?: string;
  amount: number;
  additional_amount: number;
}) => {
  const { data } = await apiClient.post("/coupons/apply", payload);
  return data;
};
