import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import axiosInstance, { refreshInstance, tokenService } from '../axiosInstance';

describe('axiosInstance', () => {
    beforeEach(() => {
        localStorage.clear();
        vi.restoreAllMocks();
    });

    afterEach(() => {
        localStorage.clear();
        vi.restoreAllMocks();
    });
    // ... (omitting unchanged tests for brevity, will apply in full in multi_replace if needed)

    describe('module exports', () => {
        it('exports axios instance as default', () => {
            expect(axiosInstance).toBeDefined();
            expect(typeof axiosInstance).toBe('function');
        });

        it('has request method', () => {
            expect(axiosInstance.request).toBeDefined();
        });

        it('has get method', () => {
            expect(axiosInstance.get).toBeDefined();
        });

        it('has post method', () => {
            expect(axiosInstance.post).toBeDefined();
        });

        it('has put method', () => {
            expect(axiosInstance.put).toBeDefined();
        });

        it('has delete method', () => {
            expect(axiosInstance.delete).toBeDefined();
        });

        it('has interceptors', () => {
            expect(axiosInstance.interceptors).toBeDefined();
            expect(axiosInstance.interceptors.request).toBeDefined();
            expect(axiosInstance.interceptors.response).toBeDefined();
        });
    });

    describe('configuration', () => {
        it('has correct default headers', () => {
            expect(axiosInstance.defaults.headers['Content-Type']).toBe('application/json');
        });

        it('has baseURL configured', () => {
            expect(axiosInstance.defaults.baseURL).toBeDefined();
        });
    });

    describe('token management', () => {
        it('can access localStorage for token', () => {
            localStorage.setItem('authToken', 'test-token');
            expect(localStorage.getItem('authToken')).toBe('test-token');
        });

        it('can access localStorage for refresh token', () => {
            localStorage.setItem('refreshToken', 'refresh-token');
            expect(localStorage.getItem('refreshToken')).toBe('refresh-token');
        });
    });

    describe('interceptors', () => {
        it('should add Authorization header if token exists', () => {
            localStorage.setItem('authToken', 'test-token');
            const config = { headers: {} as any };
            const requestInterceptor = (axiosInstance.interceptors.request as any).handlers[0].fulfilled;
            const updatedConfig = requestInterceptor(config);
            expect(updatedConfig.headers.Authorization).toBe('Bearer test-token');
        });

        it('should NOT add Authorization header if token does NOT exist', () => {
            const config = { headers: {} as any };
            const requestInterceptor = (axiosInstance.interceptors.request as any).handlers[0].fulfilled;
            const updatedConfig = requestInterceptor(config);
            expect(updatedConfig.headers.Authorization).toBeUndefined();
        });

        it('should handle request error', async () => {
            const error = new Error('test-error');
            const requestInterceptorError = (axiosInstance.interceptors.request as any).handlers[0].rejected;
            await expect(requestInterceptorError(error)).rejects.toThrow('test-error');
        });

        it('should return response on success', () => {
            const response = { data: 'test' };
            const responseInterceptor = (axiosInstance.interceptors.response as any).handlers[0].fulfilled;
            expect(responseInterceptor(response)).toEqual(response);
        });

        it('should handle non-401 errors', async () => {
            const error = { response: { status: 500 } };
            const responseInterceptorError = (axiosInstance.interceptors.response as any).handlers[0].rejected;
            await expect(responseInterceptorError(error)).rejects.toEqual(error);
        });

        it('should handle 401 error and refresh token', async () => {
            localStorage.setItem('refreshToken', 'old-refresh-token');
            const refreshSpy = vi.spyOn(tokenService, 'refreshToken').mockResolvedValue({
                access_token: 'new-token', refresh_token: 'new-refresh-token'
            });

            // Mocking request method on axiosInstance - this is what axiosInstance(config) calls internally
            const requestSpy = vi.spyOn(axiosInstance, 'request').mockResolvedValue({ data: 'retry-success' } as any);

            const error = {
                response: { status: 401 },
                config: { url: '/test', headers: {} }
            };

            const responseInterceptorError = (axiosInstance.interceptors.response as any).handlers[0].rejected;

            const result = await responseInterceptorError(error);

            expect(result.data).toBe('retry-success');
            expect(refreshSpy).toHaveBeenCalledWith('old-refresh-token');
            expect(requestSpy).toHaveBeenCalled();
        });
    });

    // Helper to avoid issues with axiosInstance being a function and an object
    async function responseHandlerWrapper(handler: Function, error: any) {
        try {
            return await handler(error);
        } catch (e) {
            return Promise.reject(e);
        }
    }

    describe('tokenService', () => {
        it('should refresh token successfully', async () => {
            const data = { access_token: 'new-token', refresh_token: 'new-refresh' };
            const refreshSpy = vi.spyOn(refreshInstance, 'post').mockResolvedValue({ data });

            const result = await tokenService.refreshToken('old-refresh');

            expect(result).toEqual(data);
            expect(refreshSpy).toHaveBeenCalledWith('/auth/refresh', { refresh_token: 'old-refresh' });
            expect(localStorage.getItem('authToken')).toBe('new-token');
            expect(localStorage.getItem('refreshToken')).toBe('new-refresh');
        });

        it('should handle refresh token failure', async () => {
            const errorMsg = 'Refresh failed';
            const refreshSpy = vi.spyOn(refreshInstance, 'post').mockRejectedValue({
                response: { data: { message: errorMsg } }
            });

            await expect(tokenService.refreshToken('old-refresh')).rejects.toEqual({ message: errorMsg });
        });
    });
});
