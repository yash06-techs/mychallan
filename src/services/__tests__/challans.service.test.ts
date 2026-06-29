import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
    fetchChallansByVehicle,
    GetUserChallans,
    calculatePaymentFees,
    GetUserVehicles,
} from '../challans.service';
import apiClient from '../axiosInstance';

// Mock axios instance
vi.mock('../axiosInstance');

describe('challans.service', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('fetchChallansByVehicle', () => {
        it('fetches challans for a vehicle number', async () => {
            const mockChallans = {
                challans: [
                    { id: '1', amount: 1000, status: 'pending' },
                    { id: '2', amount: 500, status: 'paid' },
                ],
            };
            vi.mocked(apiClient.get).mockResolvedValue({ data: mockChallans });

            const result = await fetchChallansByVehicle('DL01AB1234');

            expect(apiClient.get).toHaveBeenCalledWith('/challans/', {
                params: {
                    vehicle_number: 'DL01AB1234',
                },
            });
            expect(result).toEqual(mockChallans);
        });

        it('handles plain data response without wrapper', async () => {
            const mockData = [
                { id: '1', amount: 1000 },
                { id: '2', amount: 500 },
            ];
            vi.mocked(apiClient.get).mockResolvedValue({ data: mockData });

            const result = await fetchChallansByVehicle('DL01AB1234');

            expect(result).toEqual(mockData);
        });

        it('handles response with results field', async () => {
            const mockData = {
                results: [{ id: '1', amount: 1000 }],
            };
            vi.mocked(apiClient.get).mockResolvedValue({ data: mockData });

            const result = await fetchChallansByVehicle('DL01AB1234');

            expect(result).toEqual(mockData);
        });

        it('handles API errors', async () => {
            vi.mocked(apiClient.get).mockRejectedValue(new Error('Network error'));

            await expect(fetchChallansByVehicle('DL01AB1234')).rejects.toThrow('Network error');
        });
    });

    describe('GetUserChallans', () => {
        it('fetches user challans without params', async () => {
            const mockData = {
                challans: [{ id: '1', amount: 1000 }],
            };
            vi.mocked(apiClient.get).mockResolvedValue({ data: mockData });

            const result = await GetUserChallans();

            expect(apiClient.get).toHaveBeenCalledWith('/challans/user', {
                params: {},
            });
            expect(result).toEqual(mockData);
        });

        it('fetches user challans with filter params', async () => {
            const mockData = {
                challans: [{ id: '1', amount: 1000 }],
            };
            const params = { status: 'pending', limit: 10 };
            vi.mocked(apiClient.get).mockResolvedValue({ data: mockData });

            const result = await GetUserChallans(params);

            expect(apiClient.get).toHaveBeenCalledWith('/challans/user', {
                params,
            });
            expect(result).toEqual(mockData);
        });

        it('handles empty response', async () => {
            vi.mocked(apiClient.get).mockResolvedValue({ data: { challans: [] } });

            const result = await GetUserChallans();

            expect(result).toEqual({ challans: [] });
        });
    });

    describe('calculatePaymentFees', () => {
        it('calculates payment fees for given challan IDs and amount', async () => {
            const mockFees = {
                original_amount: 1000,
                total_legal_fees: 200,
                gst_on_legal_fees: 36,
                platform_fee: 99,
                total_additional_fees: 335,
                final_amount: 1335,
                gst_percentage: 18,
                platform_fee_flat: 99,
                breakdown: [
                    { challan_number: 'C1', state: 'Delhi', challan_amount: 500, legal_fee: 100 },
                    { challan_number: 'C2', state: 'Delhi', challan_amount: 500, legal_fee: 100 },
                ],
            };
            vi.mocked(apiClient.post).mockResolvedValue({ data: mockFees });

            const result = await calculatePaymentFees(['ch1', 'ch2'], 1000);

            expect(apiClient.post).toHaveBeenCalledWith('/payment/calculate-fees', {
                challan_ids: ['ch1', 'ch2'],
                amount: 1000,
            });
            expect(result).toEqual(mockFees);
        });

        it('handles zero amount', async () => {
            const mockFees = {
                original_amount: 0,
                total_legal_fees: 0,
                gst_on_legal_fees: 0,
                platform_fee: 0,
                total_additional_fees: 0,
                final_amount: 0,
                gst_percentage: 18,
                platform_fee_flat: 99,
                breakdown: [],
            };
            vi.mocked(apiClient.post).mockResolvedValue({ data: mockFees });

            const result = await calculatePaymentFees([], 0);

            expect(result).toEqual(mockFees);
        });

        it('handles large amounts', async () => {
            const mockFees = {
                original_amount: 100000,
                total_legal_fees: 5000,
                gst_on_legal_fees: 900,
                platform_fee: 99,
                total_additional_fees: 5999,
                final_amount: 105999,
                gst_percentage: 18,
                platform_fee_flat: 99,
                breakdown: [],
            };
            vi.mocked(apiClient.post).mockResolvedValue({ data: mockFees });

            const result = await calculatePaymentFees(['ch1'], 100000);

            expect(result.final_amount).toBe(105999);
        });
    });

    describe('GetUserVehicles', () => {
        it('fetches user vehicles', async () => {
            const mockVehicles = {
                vehicles: [
                    { id: '1', number: 'DL01AB1234', type: 'car' },
                    { id: '2', number: 'DL02CD5678', type: 'bike' },
                ],
            };
            vi.mocked(apiClient.get).mockResolvedValue({ data: mockVehicles });

            const result = await GetUserVehicles();

            expect(apiClient.get).toHaveBeenCalledWith('/vehicle/me/vehicles');
            expect(result).toEqual(mockVehicles);
        });

        it('handles empty vehicle list', async () => {
            vi.mocked(apiClient.get).mockResolvedValue({ data: { vehicles: [] } });

            const result = await GetUserVehicles();

            expect(result).toEqual({ vehicles: [] });
        });

        it('handles API errors', async () => {
            vi.mocked(apiClient.get).mockRejectedValue(new Error('Unauthorized'));

            await expect(GetUserVehicles()).rejects.toThrow('Unauthorized');
        });
    });
});
