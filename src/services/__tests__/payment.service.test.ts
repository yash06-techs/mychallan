import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createPaymentOrder, verifyPayment } from '../payment.service';
import apiClient from '../axiosInstance';

// Mock axios instance
vi.mock('../axiosInstance');

describe('payment.service', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('createPaymentOrder', () => {
        it('creates payment order successfully', async () => {
            const mockResponse = {
                data: {
                    order_id: 'order_123',
                    amount: 1000,
                    currency: 'INR',
                    razorpay_key: 'rzp_test_key',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            const challanIds = ['challan1', 'challan2'];
            const amount = 1000;
            const uuid = 'uuid-123-456';

            const result = await createPaymentOrder(challanIds, amount, uuid);

            expect(apiClient.post).toHaveBeenCalledWith('/payment/create-order', {
                challan_ids: challanIds,
                amount,
                idempotency_key: uuid,
            });
            expect(result).toEqual(mockResponse.data);
            expect(result.order_id).toBe('order_123');
        });

        it('handles single challan payment', async () => {
            const mockResponse = {
                data: {
                    order_id: 'order_456',
                    amount: 500,
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            const result = await createPaymentOrder(['challan1'], 500, 'uuid-789');

            expect(result.order_id).toBe('order_456');
        });

        it('throws error if order_id is missing', async () => {
            const mockResponse = {
                data: {
                    amount: 1000,
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            await expect(
                createPaymentOrder(['challan1'], 1000, 'uuid-123')
            ).rejects.toThrow('Order creation failed or missing order_id');
        });

        it('throws error if response data is null', async () => {
            vi.mocked(apiClient.post).mockResolvedValue({ data: null });

            await expect(
                createPaymentOrder(['challan1'], 1000, 'uuid-123')
            ).rejects.toThrow('Order creation failed or missing order_id');
        });

        it('handles API errors', async () => {
            vi.mocked(apiClient.post).mockRejectedValue(new Error('Payment gateway error'));

            await expect(
                createPaymentOrder(['challan1'], 1000, 'uuid-123')
            ).rejects.toThrow('Payment gateway error');
        });

        it('handles bulk payment with multiple challans', async () => {
            const mockResponse = {
                data: {
                    order_id: 'order_bulk_123',
                    amount: 5000,
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            const challanIds = ['c1', 'c2', 'c3', 'c4', 'c5'];
            const result = await createPaymentOrder(challanIds, 5000, 'uuid-bulk');

            expect(apiClient.post).toHaveBeenCalledWith('/payment/create-order', {
                challan_ids: challanIds,
                amount: 5000,
                idempotency_key: 'uuid-bulk',
            });
        });
    });

    describe('verifyPayment', () => {
        it('verifies payment successfully', async () => {
            const mockResponse = {
                data: {
                    status: 'success',
                    payment_id: 'pay_123',
                    message: 'Payment verified',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            const result = await verifyPayment(
                'order_123',
                'pay_123',
                'signature_abc'
            );

            expect(apiClient.post).toHaveBeenCalledWith('/payment/verify', {
                razorpay_order_id: 'order_123',
                razorpay_payment_id: 'pay_123',
                razorpay_signature: 'signature_abc',
            });
            expect(result).toEqual(mockResponse.data);
            expect(result.status).toBe('success');
        });

        it('throws error if status is missing', async () => {
            const mockResponse = {
                data: {
                    payment_id: 'pay_123',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            await expect(
                verifyPayment('order_123', 'pay_123', 'sig_abc')
            ).rejects.toThrow('Payment verify failed or status missing');
        });

        it('throws error if response data is null', async () => {
            vi.mocked(apiClient.post).mockResolvedValue({ data: null });

            await expect(
                verifyPayment('order_123', 'pay_123', 'sig_abc')
            ).rejects.toThrow('Payment verify failed or status missing');
        });

        it('handles verification failure', async () => {
            const mockResponse = {
                data: {
                    status: 'failed',
                    message: 'Invalid signature',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            const result = await verifyPayment('order_123', 'pay_123', 'invalid_sig');

            expect(result.status).toBe('failed');
            expect(result.message).toBe('Invalid signature');
        });

        it('handles API errors', async () => {
            vi.mocked(apiClient.post).mockRejectedValue(new Error('Verification failed'));

            await expect(
                verifyPayment('order_123', 'pay_123', 'sig_abc')
            ).rejects.toThrow('Verification failed');
        });
    });
});
