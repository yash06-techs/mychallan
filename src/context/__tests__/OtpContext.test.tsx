import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { OtpProvider, useOtp } from '../OtpContext';

describe('OtpContext', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('initializes with null values', () => {
        const { result } = renderHook(() => useOtp(), {
            wrapper: OtpProvider,
        });

        expect(result.current.otp).toBeNull();
        expect(result.current.token).toBeNull();
    });

    it('setOtpData updates otp and token', () => {
        const { result } = renderHook(() => useOtp(), {
            wrapper: OtpProvider,
        });

        act(() => {
            result.current.setOtpData('123456', 'test-token-abc');
        });

        expect(result.current.otp).toBe('123456');
        expect(result.current.token).toBe('test-token-abc');
    });

    it('clearOtpData resets otp and token to null', () => {
        const { result } = renderHook(() => useOtp(), {
            wrapper: OtpProvider,
        });

        act(() => {
            result.current.setOtpData('123456', 'test-token-abc');
        });

        expect(result.current.otp).toBe('123456');
        expect(result.current.token).toBe('test-token-abc');

        act(() => {
            result.current.clearOtpData();
        });

        expect(result.current.otp).toBeNull();
        expect(result.current.token).toBeNull();
    });

    it('throws error when useOtp is used outside OtpProvider', () => {
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => { });

        expect(() => {
            renderHook(() => useOtp());
        }).toThrow('useOtp must be used within an OtpProvider');

        consoleError.mockRestore();
    });

    it('updates otp and token independently', () => {
        const { result } = renderHook(() => useOtp(), {
            wrapper: OtpProvider,
        });

        act(() => {
            result.current.setOtpData('111111', 'token-1');
        });

        expect(result.current.otp).toBe('111111');
        expect(result.current.token).toBe('token-1');

        act(() => {
            result.current.setOtpData('222222', 'token-2');
        });

        expect(result.current.otp).toBe('222222');
        expect(result.current.token).toBe('token-2');
    });
});
