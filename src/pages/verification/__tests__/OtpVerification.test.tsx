import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import OtpVerification from '../OtpVerification';
import * as authService from 'services/auth.service';
import { toast } from 'react-toastify';

const { mockNavigate, mockLocation } = vi.hoisted(() => ({
    mockNavigate: vi.fn(),
    mockLocation: vi.fn(() => ({ state: { phoneNumber: '9876543210', vehicleNumber: 'DL01AB1234' } })),
}));

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
        useLocation: () => mockLocation(),
    };
});

const mockSetOtpData = vi.fn();
const mockSetAuth = vi.fn();

const mockOtpData = {
    otp: '123456',
    token: 'test-token',
    setOtpData: mockSetOtpData
};

const mockAuthData = { setAuth: mockSetAuth };

vi.mock('../../../context/OtpContext', () => ({
    useOtp: () => mockOtpData,
}));

vi.mock('../../../context/AuthContext', () => ({
    useAuth: () => mockAuthData,
}));

vi.mock('../../../components/AppIcon', () => ({
    default: ({ name }: { name: string }) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

vi.mock('services/auth.service', () => ({
    verifyOTPWithBackend: vi.fn(),
    loginAndGetOTP: vi.fn(),
}));

vi.mock('react-toastify', () => ({
    toast: {
        error: vi.fn(),
        success: vi.fn(),
    },
}));

describe('OtpVerification', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.useRealTimers(); // Default to real timers
        mockLocation.mockReturnValue({ state: { phoneNumber: '9876543210', vehicleNumber: 'DL01AB1234' } });

        // Mock localStorage
        const localStorageMock = (function () {
            let store: Record<string, string> = {};
            return {
                getItem: (key: string) => store[key] || null,
                setItem: (key: string, value: string) => { store[key] = value.toString(); },
                removeItem: (key: string) => { delete store[key]; },
                clear: () => { store = {}; }
            };
        })();
        Object.defineProperty(window, 'localStorage', { value: localStorageMock, writable: true });
    });

    it('renders OTP verification form with all elements', () => {
        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        expect(screen.getByText(/Enter OTP/i)).toBeInTheDocument();
        expect(screen.getByText(/9876543210/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText('_ _ _ _ _ _')).toBeInTheDocument();
        expect(screen.getByText(/Verify OTP/i)).toBeInTheDocument();
        expect(screen.getByText(/Resend OTP/i)).toBeInTheDocument();
    });

    it('redirects to home if phoneNumber is missing', () => {
        mockLocation.mockReturnValue({ state: {} });
        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('handles OTP input correctly', () => {
        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText('_ _ _ _ _ _');
        fireEvent.change(input, { target: { value: '123abc456' } });
        expect(input).toHaveValue('123456');
    });

    it('shows error if OTP is incomplete on submit', async () => {
        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText('_ _ _ _ _ _');
        fireEvent.change(input, { target: { value: '123' } });
        fireEvent.click(screen.getByText(/Verify OTP/i));

        expect(screen.getByText(/Please enter the 6-digit OTP/i)).toBeInTheDocument();
    });

    it('handles successful OTP verification', async () => {
        (authService.verifyOTPWithBackend as any).mockResolvedValue({
            access_token: 'new-access-token',
            refresh_token: 'new-refresh-token',
            user_id: 'user-123'
        });

        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText('_ _ _ _ _ _');
        fireEvent.change(input, { target: { value: '123456' } });

        fireEvent.click(screen.getByText(/Verify OTP/i));

        await waitFor(() => {
            expect(authService.verifyOTPWithBackend).toHaveBeenCalledWith('123456', '9876543210');
            expect(mockSetAuth).toHaveBeenCalledWith({
                token: 'new-access-token',
                userId: 'user-123',
                phoneNumber: '9876543210'
            });
            expect(mockNavigate).toHaveBeenCalledWith('/all-challans', expect.any(Object));
        });
    });

    it('handles OTP verification failure', async () => {
        (authService.verifyOTPWithBackend as any).mockRejectedValue(new Error('Invalid otp'));

        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText('_ _ _ _ _ _');
        fireEvent.change(input, { target: { value: '123456' } });

        fireEvent.click(screen.getByText(/Verify OTP/i));

        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith('Invalid otp');
        });
    });

    it('handles resending OTP successfully', async () => {
        vi.useFakeTimers();
        (authService.loginAndGetOTP as any).mockResolvedValue({
            otp: '654321',
            token: 'new-otp-token'
        });

        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Resend OTP/i));

        // Wait for service call and state updates
        await vi.advanceTimersByTimeAsync(0);

        expect(authService.loginAndGetOTP).toHaveBeenCalledWith('9876543210');
        expect(mockSetOtpData).toHaveBeenCalledWith('654321', 'new-otp-token');
        expect(toast.success).toHaveBeenCalledWith('OTP resent successfully!');

        // Check cooldown
        expect(screen.getByText(/Resend in 30s/i)).toBeInTheDocument();

        act(() => {
            vi.advanceTimersByTime(1000);
        });

        expect(screen.getByText(/Resend in 29s/i)).toBeInTheDocument();
    });

    it('handles resending OTP failure', async () => {
        (authService.loginAndGetOTP as any).mockRejectedValue({ message: 'Failed to resend' });

        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Resend OTP/i));

        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith('Failed to resend');
        });
    });

    it('clears pendingVehicleSearch from localStorage on success', async () => {
        localStorage.setItem('pendingVehicleSearch', 'DL01AB1234');
        (authService.verifyOTPWithBackend as any).mockResolvedValue({
            access_token: 'token',
            refresh_token: 'refresh',
            user_id: 'uid'
        });

        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText('_ _ _ _ _ _'), { target: { value: '123456' } });
        fireEvent.click(screen.getByText(/Verify OTP/i));

        await waitFor(() => {
            expect(localStorage.getItem('pendingVehicleSearch')).toBeNull();
        });
    });

    it('gets vehicle number from localStorage if not in state', () => {
        mockLocation.mockReturnValue({ state: { phoneNumber: '9876543210', vehicleNumber: '' } } as any);
        localStorage.setItem('pendingVehicleSearch', 'LOCAL123');

        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        expect(screen.getByText('LOCAL123')).toBeInTheDocument();
    });

    it('does not resend if already resending or on cooldown', async () => {
        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        // Mock resending state by making the service call hang
        let resolveResend: any;
        (authService.loginAndGetOTP as any).mockReturnValue(new Promise(resolve => { resolveResend = resolve; }));

        const resendBtn = screen.getByText(/Resend OTP/i);
        fireEvent.click(resendBtn);

        // Try clicking again while resending is true
        fireEvent.click(resendBtn);
        expect(authService.loginAndGetOTP).toHaveBeenCalledTimes(1);

        await act(async () => {
            resolveResend({ otp: '111', token: 'ttt' });
        });
    });

    it('handles verification success with missing user_id', async () => {
        (authService.verifyOTPWithBackend as any).mockResolvedValue({
            access_token: 'token',
            refresh_token: 'refresh',
            // user_id missing
        });

        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText('_ _ _ _ _ _'), { target: { value: '123456' } });
        fireEvent.click(screen.getByText(/Verify OTP/i));

        await waitFor(() => {
            expect(mockSetAuth).toHaveBeenCalledWith(expect.objectContaining({
                userId: ''
            }));
        });
    });

    it('handles resend error with no message', async () => {
        (authService.loginAndGetOTP as any).mockRejectedValue({}); // No message

        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Resend OTP/i));

        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith('Failed to resend OTP. Please try again.');
        });
    });

    it('shows verifying state during submission', async () => {
        let resolveVerify: any;
        (authService.verifyOTPWithBackend as any).mockReturnValue(new Promise(resolve => { resolveVerify = resolve; }));

        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText('_ _ _ _ _ _'), { target: { value: '123456' } });
        fireEvent.submit(screen.getByRole('button', { name: /Verify OTP/i }));

        expect(screen.getByText(/Verifying.../i)).toBeInTheDocument();

        await act(async () => {
            resolveVerify({ access_token: 't', refresh_token: 'r', user_id: 'u' });
        });
    });

    it('shows resending state during OTP resend', async () => {
        let resolveResend: any;
        (authService.loginAndGetOTP as any).mockReturnValue(new Promise(resolve => { resolveResend = resolve; }));

        render(
            <MemoryRouter>
                <OtpVerification />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Resend OTP/i));
        expect(screen.getByText(/Sending.../i)).toBeInTheDocument();

        await act(async () => {
            resolveResend({ otp: '123', token: 'token' });
        });
    });
});
