import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import ChallanPaymentOptions from '../ChallanPaymentOptions';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
        useParams: () => ({ id: '123' }),
        useLocation: vi.fn(),
    };
});

vi.mock('../../../components/AppIcon', () => ({
    default: ({ name }: { name: string }) => <span data-testid={`icon-${name}`}>{name}</span>,
}));

describe('ChallanPaymentOptions', () => {
    const mockChallan = {
        id: 'CH123',
        amount: 1000,
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders error message when challan is missing', () => {
        (useLocation as any).mockReturnValue({ state: {} });
        render(
            <MemoryRouter>
                <ChallanPaymentOptions />
            </MemoryRouter>
        );
        expect(screen.getByText(/Payment info missing/i)).toBeInTheDocument();

        fireEvent.click(screen.getByText(/Back to Challans/i));
        expect(mockNavigate).toHaveBeenCalledWith('/all-challans');
    });

    it('renders payment options when challan is provided', () => {
        (useLocation as any).mockReturnValue({
            state: { challan: mockChallan }
        });
        render(
            <MemoryRouter>
                <ChallanPaymentOptions />
            </MemoryRouter>
        );
        expect(screen.getByText(/Complete Payment/i)).toBeInTheDocument();
        expect(screen.getByText(/CH123/i)).toBeInTheDocument();
        // Base: 1000, Legal: 100, GST: 18 -> Total: 1118
        expect(screen.getByText(/₹1118/i)).toBeInTheDocument();
    });

    it('allows switching payment methods', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanPaymentOptions />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Cards/i));
        expect(screen.getByText(/Pay using Card/i)).toBeInTheDocument();

        fireEvent.click(screen.getByText(/Net Banking/i));
        expect(screen.getByText(/You will be redirected/i)).toBeInTheDocument();

        fireEvent.click(screen.getByText(/Wallets/i));
        expect(screen.getByText(/Pay using popular wallets/i)).toBeInTheDocument();

        fireEvent.click(screen.getByText(/UPI/i));
        expect(screen.getByText(/Pay via UPI/i)).toBeInTheDocument();
    });

    it('handles UPI payment flow and validation', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanPaymentOptions />
            </MemoryRouter>
        );

        // Submit without selecting app
        const payButton = screen.queryByText(/^Pay$/i);
        // Initially Pay button is hidden until app is selected
        expect(payButton).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /GPay/i }));
        const activePayButton = screen.getByText(/^Pay$/i);

        // Submit without UPI ID
        fireEvent.click(activePayButton);
        expect(screen.getByText(/Please enter a valid UPI ID/i)).toBeInTheDocument();

        // Submit with invalid UPI ID
        const upiInput = screen.getByPlaceholderText(/username@bank/i);
        fireEvent.change(upiInput, { target: { value: 'invalid' } });
        fireEvent.click(activePayButton);
        expect(screen.getByText(/Please enter a valid UPI ID/i)).toBeInTheDocument();

        // Correct submission
        fireEvent.change(upiInput, { target: { value: 'test@okaxis' } });
        fireEvent.click(activePayButton);

        expect(mockNavigate).toHaveBeenCalledWith('/challans/123/success', expect.any(Object));
    });

    it('navigates to net banking page', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanPaymentOptions />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Net Banking/i));
        fireEvent.click(screen.getByText(/^Pay$/i));

        expect(mockNavigate).toHaveBeenCalledWith('/challans/123/netbanking', expect.any(Object));
    });

    it('handles back button', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanPaymentOptions />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Back/i));
        expect(mockNavigate).toHaveBeenCalledWith(-1);
    });
});
