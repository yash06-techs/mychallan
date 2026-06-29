import apiClient from "./axiosInstance";

export const fetchChallansByVehicle = async (vehicleNumber: string) => {
  const { data } = await apiClient.get("/challans/", {
    params: {
      vehicle_number: vehicleNumber,
    },
  });

  if (!Array.isArray(data?.challans) && !data?.results && !data?.data) {
    return data; // backend might give plain data without wrapper
  }

  return data;
};

export const GetUserChallans = async (params?: Record<string, any>) => {
  const { data } = await apiClient.get("/challans/user", {
    params: params || {},
  });

  return data;
};

/**
 * Calculate Payment Fees
 * @param challanIds string[] — IDs of the selected challans
 * @param amount number
 * @returns state-wise legal fee breakdown response
 */
export const calculatePaymentFees = async (challanIds: string[], amount: number) => {
  const { data } = await apiClient.post("/payment/calculate-fees", {
    challan_ids: challanIds,
    amount,
  });

  return data;
};

export const GetUserVehicles = async () => {
  const { data } = await apiClient.get("/vehicle/me/vehicles");
  return data;
};

export const DeleteVehicle = async (vehicleId: string) => {
  const { data } = await apiClient.delete("/vehicle/", {
    data: { vehicle_ids: [vehicleId] },
  });
  return data;
};

export const DeleteAllVehicles = async (vehicleIds: string[]) => {
  const { data } = await apiClient.delete("/vehicle/", {
    data: { vehicle_ids: vehicleIds },
  });
  return data;
};
