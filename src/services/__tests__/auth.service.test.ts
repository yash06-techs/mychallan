import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
    loginAndGetOTP,
    verifyOTPWithBackend,
    logout,
    setAuthToken,
    clearAuthToken
} from '../auth.service';
import apiClient from '../axiosInstance';
import { toast } from 'react-toastify';

// Mock dependencies
vi.mock('../axiosInstance');
vi.mock('react-toastify', () => ({
    toast: {
        success: vi.fn(),
        error: vi.fn(),
    },
}));

describe('auth.service', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    });

    afterEach(() => {
        localStorage.clear();
    });

    describe('setAuthToken', () => {
        it('stores token in localStorage', () => {
            const token = 'test-token-123';
            setAuthToken(token);
            expect(localStorage.getItem('authToken')).toBe(token);
        });
    });

    describe('clearAuthToken', () => {
        it('removes authToken and refreshToken from localStorage', () => {
            localStorage.setItem('authToken', 'auth-token');
            localStorage.setItem('refreshToken', 'refresh-token');

            clearAuthToken();

            expect(localStorage.getItem('authToken')).toBeNull();
            expect(localStorage.getItem('refreshToken')).toBeNull();
        });
    });

    describe('loginAndGetOTP', () => {
        it('returns OTP and token on successful login', async () => {
            const mockResponse = {
                data: {
                    otp: '123456',
                    token: 'test-token',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            const result = await loginAndGetOTP('9876543210');

            expect(apiClient.post).toHaveBeenCalledWith('/auth/login', {
                phone_number: '9876543210',
            });
            expect(result).toEqual({
                otp: '123456',
                token: 'test-token',
            });
        });

        it('handles OTP field variations (OTP, otp_code, debug_otp)', async () => {
            const mockResponse = {
                data: {
                    OTP: '654321',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            const result = await loginAndGetOTP('9876543210');

            expect(result.otp).toBe('654321');
        });

        it('generates temp token if not provided', async () => {
            const mockResponse = {
                data: {
                    otp: '123456',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            const result = await loginAndGetOTP('9876543210');

            expect(result.token).toMatch(/^temp_9876543210_/);
        });

        it('throws error if OTP is missing', async () => {
            const mockResponse = {
                data: {},
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            await expect(loginAndGetOTP('9876543210')).rejects.toThrow('OTP not returned from backend');
        });

        it('handles API errors', async () => {
            vi.mocked(apiClient.post).mockRejectedValue(new Error('Network error'));

            await expect(loginAndGetOTP('9876543210')).rejects.toThrow('Network error');
        });
    });

    describe('verifyOTPWithBackend', () => {
        it('verifies OTP and stores tokens', async () => {
            const mockResponse = {
                data: {
                    access_token: 'access-token-123',
                    refresh_token: 'refresh-token-456',
                    user: { id: '1', phone: '9876543210' },
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            const result = await verifyOTPWithBackend('123456', '9876543210', 'temp-token');

            expect(apiClient.post).toHaveBeenCalledWith('/auth/verify', {
                otp: '123456',
                phone_number: '9876543210',
                token: 'temp-token',
            });
            expect(localStorage.getItem('authToken')).toBe('access-token-123');
            expect(localStorage.getItem('refreshToken')).toBe('refresh-token-456');
            expect(result).toEqual(mockResponse.data);
        });

        it('does not send temp token to backend', async () => {
            const mockResponse = {
                data: {
                    access_token: 'access-token-123',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            await verifyOTPWithBackend('123456', '9876543210', 'temp_9876543210_123');

            expect(apiClient.post).toHaveBeenCalledWith('/auth/verify', {
                otp: '123456',
                phone_number: '9876543210',
            });
        });

        it('throws error if access_token is missing', async () => {
            const mockResponse = {
                data: {},
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            await expect(verifyOTPWithBackend('123456', '9876543210')).rejects.toThrow('Access token missing');
        });

        it('handles missing refresh_token gracefully', async () => {
            const mockResponse = {
                data: {
                    access_token: 'access-token-123',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            await verifyOTPWithBackend('123456', '9876543210');

            expect(localStorage.getItem('authToken')).toBe('access-token-123');
            expect(localStorage.getItem('refreshToken')).toBeNull();
        });
    });

    describe('logout', () => {
        it('logs out successfully and clears tokens', async () => {
            localStorage.setItem('refreshToken', 'refresh-token');
            const mockResponse = {
                data: {
                    message: 'Logged out successfully',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            await logout();

            expect(apiClient.post).toHaveBeenCalledWith('/auth/logout', {
                refresh_token: 'refresh-token',
            });
            expect(localStorage.getItem('authToken')).toBeNull();
            expect(localStorage.getItem('refreshToken')).toBeNull();
            expect(toast.success).toHaveBeenCalledWith('Logged out successfully');
        });

        it('shows error toast on logout failure', async () => {
            const mockResponse = {
                data: {
                    message: 'Logout failed',
                },
            };
            vi.mocked(apiClient.post).mockResolvedValue(mockResponse);

            await logout();

            expect(toast.error).toHaveBeenCalledWith('Logout failed');
        });

        it('handles API errors during logout', async () => {
            vi.mocked(apiClient.post).mockRejectedValue(new Error('Network error'));

            await expect(logout()).rejects.toThrow('Network error');
        });
    });
});
