import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import ChallanNetBanking from '../ChallanNetBanking';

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

describe('ChallanNetBanking', () => {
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
                <ChallanNetBanking />
            </MemoryRouter>
        );
        expect(screen.getByText(/Payment info missing/i)).toBeInTheDocument();

        fireEvent.click(screen.getByText(/Back to Challans/i));
        expect(mockNavigate).toHaveBeenCalledWith('/all-challans');
    });

    it('renders form correctly when challan is provided', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanNetBanking />
            </MemoryRouter>
        );
        expect(screen.getByText('CH123')).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/State Bank of India/i)).toBeInTheDocument();
    });

    it('shows error when fields are empty on submit', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanNetBanking />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Submit & Pay/i));
        expect(screen.getByText(/Please fill all the fields/i)).toBeInTheDocument();
    });

    it('navigates to success page on valid submission', () => {
        (useLocation as any).mockReturnValue({
            state: { challan: mockChallan, vehicleNumber: 'ABC', phoneNumber: '123' }
        });
        render(
            <MemoryRouter>
                <ChallanNetBanking />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText(/State Bank of India/i), { target: { value: 'SBI' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter account number/i), { target: { value: '123456' } });
        fireEvent.change(screen.getByPlaceholderText(/SBIN0001234/i), { target: { value: 'SBIN001' } });

        fireEvent.click(screen.getByText(/Submit & Pay/i));

        expect(mockNavigate).toHaveBeenCalledWith('/challans/123/success', expect.any(Object));
        const callState = mockNavigate.mock.calls[0][1].state;
        expect(callState.method).toBe('Net Banking');
        expect(callState.vehicleNumber).toBe('ABC');
    });

    it('handles back button', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanNetBanking />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Back/i));
        expect(mockNavigate).toHaveBeenCalledWith(-1);
    });

    it('calculates totals correctly if totalPayable is not provided', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanNetBanking />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText(/State Bank of India/i), { target: { value: 'SBI' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter account number/i), { target: { value: '123456' } });
        fireEvent.change(screen.getByPlaceholderText(/SBIN0001234/i), { target: { value: 'SBIN001' } });

        fireEvent.click(screen.getByText(/Submit & Pay/i));

        const callState = mockNavigate.mock.calls[0][1].state;
        // base 1000 + legal 100 + gst 18 = 1118
        expect(callState.totalPayable).toBe(1118);
    });
});
