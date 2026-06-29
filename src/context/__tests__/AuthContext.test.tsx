import { render, screen, renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AuthProvider, useAuth } from '../AuthContext';

describe('AuthContext', () => {
    beforeEach(() => {
        localStorage.clear();
        vi.clearAllMocks();
    });

    it('initializes with null values when localStorage is empty', () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider,
        });

        expect(result.current.token).toBeNull();
        expect(result.current.userId).toBeNull();
        expect(result.current.phoneNumber).toBeNull();
    });

    it('initializes with values from localStorage', () => {
        localStorage.setItem('authToken', 'test-token');
        localStorage.setItem('userId', 'user-123');
        localStorage.setItem('phoneNumber', '+1234567890');

        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider,
        });

        expect(result.current.token).toBe('test-token');
        expect(result.current.userId).toBe('user-123');
        expect(result.current.phoneNumber).toBe('+1234567890');
    });

    it('setAuth updates state and localStorage', () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider,
        });

        act(() => {
            result.current.setAuth({
                token: 'new-token',
                userId: 'new-user-123',
                phoneNumber: '+9876543210',
            });
        });

        expect(result.current.token).toBe('new-token');
        expect(result.current.userId).toBe('new-user-123');
        expect(result.current.phoneNumber).toBe('+9876543210');

        expect(localStorage.getItem('authToken')).toBe('new-token');
        expect(localStorage.getItem('userId')).toBe('new-user-123');
        expect(localStorage.getItem('phoneNumber')).toBe('+9876543210');
    });

    it('clearAuth removes state and localStorage', () => {
        localStorage.setItem('authToken', 'test-token');
        localStorage.setItem('userId', 'user-123');
        localStorage.setItem('phoneNumber', '+1234567890');

        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider,
        });

        act(() => {
            result.current.clearAuth();
        });

        expect(result.current.token).toBeNull();
        expect(result.current.userId).toBeNull();
        expect(result.current.phoneNumber).toBeNull();

        expect(localStorage.getItem('authToken')).toBeNull();
        expect(localStorage.getItem('userId')).toBeNull();
        expect(localStorage.getItem('phoneNumber')).toBeNull();
    });

    it('throws error when useAuth is used outside AuthProvider', () => {
        // Suppress console.error for this test
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => { });

        expect(() => {
            renderHook(() => useAuth());
        }).toThrow('useAuth must be used within an AuthProvider');

        consoleError.mockRestore();
    });

    it('provides auth context to children', () => {
        const TestComponent = () => {
            const { token } = useAuth();
            return <div>Token: {token || 'none'}</div>;
        };

        render(
            <AuthProvider>
                <TestComponent />
            </AuthProvider>
        );

        expect(screen.getByText('Token: none')).toBeInTheDocument();
    });
});
