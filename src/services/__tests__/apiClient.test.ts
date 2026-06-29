import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiRequest } from '../apiClient';
import apiClient from '../axiosInstance';

// Mock axios instance
vi.mock('../axiosInstance');

describe('apiClient', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('apiRequest', () => {
        it('makes GET request successfully', async () => {
            const mockData = { id: 1, name: 'Test' };
            vi.mocked(apiClient).mockResolvedValue({ data: mockData });

            const result = await apiRequest('GET', '/test-endpoint');

            expect(apiClient).toHaveBeenCalledWith({
                method: 'GET',
                url: '/test-endpoint',
                data: undefined,
            });
            expect(result).toEqual(mockData);
        });

        it('makes POST request with data', async () => {
            const mockData = { success: true };
            const postData = { name: 'Test', value: 123 };
            vi.mocked(apiClient).mockResolvedValue({ data: mockData });

            const result = await apiRequest('POST', '/create', postData);

            expect(apiClient).toHaveBeenCalledWith({
                method: 'POST',
                url: '/create',
                data: postData,
            });
            expect(result).toEqual(mockData);
        });

        it('makes PUT request with data', async () => {
            const mockData = { updated: true };
            const putData = { id: 1, name: 'Updated' };
            vi.mocked(apiClient).mockResolvedValue({ data: mockData });

            const result = await apiRequest('PUT', '/update/1', putData);

            expect(apiClient).toHaveBeenCalledWith({
                method: 'PUT',
                url: '/update/1',
                data: putData,
            });
            expect(result).toEqual(mockData);
        });

        it('makes DELETE request', async () => {
            const mockData = { deleted: true };
            vi.mocked(apiClient).mockResolvedValue({ data: mockData });

            const result = await apiRequest('DELETE', '/delete/1');

            expect(apiClient).toHaveBeenCalledWith({
                method: 'DELETE',
                url: '/delete/1',
                data: undefined,
            });
            expect(result).toEqual(mockData);
        });

        it('handles API errors', async () => {
            vi.mocked(apiClient).mockRejectedValue(new Error('Network error'));

            await expect(apiRequest('GET', '/error')).rejects.toThrow('Network error');
        });

        it('returns typed response', async () => {
            interface User {
                id: number;
                name: string;
                email: string;
            }

            const mockUser: User = {
                id: 1,
                name: 'John Doe',
                email: 'john@example.com',
            };
            vi.mocked(apiClient).mockResolvedValue({ data: mockUser });

            const result = await apiRequest<User>('GET', '/user/1');

            expect(result.id).toBe(1);
            expect(result.name).toBe('John Doe');
            expect(result.email).toBe('john@example.com');
        });

        it('handles empty response data', async () => {
            vi.mocked(apiClient).mockResolvedValue({ data: null });

            const result = await apiRequest('GET', '/empty');

            expect(result).toBeNull();
        });
    });
});
