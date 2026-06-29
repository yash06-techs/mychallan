import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Login from '../Login';
import { loginAndGetOTP } from 'services/auth.service';
import { toast } from 'react-toastify';

// Mock dependencies
const mockNavigate = vi.fn();
const mockSetOtpData = vi.fn();
const mockUseLocation = vi.fn();

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
        useLocation: () => mockUseLocation(),
    };
});

vi.mock('../../../context/OtpContext', () => ({
    useOtp: () => ({ setOtpData: mockSetOtpData }),
}));

vi.mock('../../../components/AppIcon', () => ({
    default: ({ name }: any) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

vi.mock('services/auth.service', () => ({
    loginAndGetOTP: vi.fn(),
}));

vi.mock('react-toastify', () => ({
    toast: {
        error: vi.fn(),
        success: vi.fn(),
    },
}));

describe('Login (PhoneVerification)', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
        mockUseLocation.mockReturnValue({ state: {} });
    });

    it('renders login form', () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        expect(screen.getByText('Login by phone')).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Enter 10-digit mobile number/i)).toBeInTheDocument();
    });

    it('renders mobile number input with +91 prefix', () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        expect(screen.getByText('+91')).toBeInTheDocument();
    });

    it('allows only digits in phone number input', () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText(/Enter 10-digit mobile number/i) as HTMLInputElement;

        fireEvent.change(input, { target: { value: 'abc123def456' } });
        expect(input.value).toBe('123456');
    });

    it('limits phone number to 10 digits', () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText(/Enter 10-digit mobile number/i) as HTMLInputElement;

        fireEvent.change(input, { target: { value: '12345678901234' } });
        expect(input.value).toBe('1234567890');
    });

    it('shows error for invalid phone number', async () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText(/Enter 10-digit mobile number/i);
        const submitButton = screen.getByText('Send OTP');

        fireEvent.change(input, { target: { value: '12345' } });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText(/Please enter a valid 10-digit mobile number/i)).toBeInTheDocument();
        });
    });

    it('renders security message', () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        expect(screen.getByText(/Your mobile number is used only for login and is kept secure/i)).toBeInTheDocument();
    });

    it('has back button', () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        const backButton = screen.getByTestId('icon-ArrowLeft').closest('button');
        expect(backButton).toBeInTheDocument();
    });

    it('back button navigates to previous page', () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        const backButton = screen.getByTestId('icon-ArrowLeft').closest('button') as HTMLButtonElement;
        fireEvent.click(backButton);
        expect(mockNavigate).toHaveBeenCalledWith(-1);
    });

    it('stores vehicle number in localStorage when provided in navigation state', async () => {
        mockUseLocation.mockReturnValue({ state: { vehicleNumber: 'DL01AB1234' } });

        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(localStorage.getItem('pendingVehicleSearch')).toBe('DL01AB1234');
        });
    });

    it('submits valid phone, calls API, stores otp, and navigates to verify page', async () => {
        (loginAndGetOTP as any).mockResolvedValue({ otp: '123456', token: 'tkn' });

        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        const input = screen.getByPlaceholderText(/Enter 10-digit mobile number/i);
        fireEvent.change(input, { target: { value: '9876543210' } });
        fireEvent.click(screen.getByText('Send OTP'));

        await waitFor(() => {
            expect(loginAndGetOTP).toHaveBeenCalledWith('9876543210');
        });

        expect(mockSetOtpData).toHaveBeenCalledWith('123456', 'tkn');
        expect(mockNavigate).toHaveBeenCalledWith(
            '/verify-otp',
            expect.objectContaining({
                replace: true,
                state: expect.objectContaining({ phoneNumber: '9876543210' }),
            })
        );
    });

    it('uses pendingVehicleSearch from localStorage when vehicleNumber is not passed', async () => {
        localStorage.setItem('pendingVehicleSearch', 'MH02CD5678');
        (loginAndGetOTP as any).mockResolvedValue({ otp: '123456', token: undefined });

        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText(/Enter 10-digit mobile number/i), {
            target: { value: '9876543210' },
        });
        fireEvent.click(screen.getByText('Send OTP'));

        await waitFor(() => {
            expect(mockNavigate).toHaveBeenCalledWith(
                '/verify-otp',
                expect.objectContaining({
                    state: expect.objectContaining({ vehicleNumber: 'MH02CD5678' }),
                })
            );
        });
    });

    it('shows toast error when API rejects with message', async () => {
        (loginAndGetOTP as any).mockRejectedValue(new Error('Boom'));

        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText(/Enter 10-digit mobile number/i), {
            target: { value: '9876543210' },
        });
        fireEvent.click(screen.getByText('Send OTP'));

        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith('Boom');
        });
    });

    it('shows toast error when API rejects with detail array', async () => {
        (loginAndGetOTP as any).mockRejectedValue({
            detail: [{ msg: 'Invalid phone' }, { msg: 'Try again' }],
        });

        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText(/Enter 10-digit mobile number/i), {
            target: { value: '9876543210' },
        });
        fireEvent.click(screen.getByText('Send OTP'));

        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith('Invalid phone, Try again');
        });
    });
});
