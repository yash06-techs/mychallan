import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import ChallanPayment from '../ChallanPayment';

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

describe('ChallanPayment', () => {
    const mockChallan = {
        id: 'CH123',
        vehicleNumber: 'ABC 123',
        status: 'Pending',
        offense: 'Speeding',
        issueDescription: 'Exceeded speed limit',
        location: 'Main St',
        date: '2024-02-12',
        dueDate: '2024-02-26',
        amount: 500,
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('navigates to all-challans if challan is missing', () => {
        (useLocation as any).mockReturnValue({ state: {} });
        render(
            <MemoryRouter>
                <ChallanPayment />
            </MemoryRouter>
        );
        expect(mockNavigate).toHaveBeenCalledWith('/all-challans');
    });

    it('renders challan details correctly when pending', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanPayment />
            </MemoryRouter>
        );
        expect(screen.getByText('CH123')).toBeInTheDocument();
        expect(screen.getByText('Pending')).toBeInTheDocument();
        expect(screen.getByText(/Speeding/i)).toBeInTheDocument();
        expect(screen.getByText(/₹500/i)).toBeInTheDocument();
        // Calculations: Fine 500, Legal 50, GST 9 -> Total 559
        expect(screen.getByText(/₹559/i)).toBeInTheDocument();

        expect(screen.getByText(/Proceed for Payment/i)).toBeInTheDocument();
    });

    it('renders correctly when already paid', () => {
        (useLocation as any).mockReturnValue({
            state: { challan: { ...mockChallan, status: 'Paid' } }
        });
        render(
            <MemoryRouter>
                <ChallanPayment />
            </MemoryRouter>
        );
        expect(screen.getByText('Paid')).toBeInTheDocument();
        expect(screen.getByText(/already paid/i)).toBeInTheDocument();
        expect(screen.queryByText(/Proceed for Payment/i)).not.toBeInTheDocument();
    });

    it('renders correctly when overdue', () => {
        (useLocation as any).mockReturnValue({
            state: { challan: { ...mockChallan, status: 'Overdue' } }
        });
        render(
            <MemoryRouter>
                <ChallanPayment />
            </MemoryRouter>
        );
        expect(screen.getByText('Overdue')).toBeInTheDocument();
    });

    it('navigates to payment options on proceed clicked', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanPayment />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Proceed for Payment/i));
        expect(mockNavigate).toHaveBeenCalledWith('/challans/123/payment-options', expect.any(Object));
    });

    it('handles back button', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanPayment />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Back/i));
        expect(mockNavigate).toHaveBeenCalledWith(-1);
    });

    it('handles unknown status in getStatusColor', () => {
        (useLocation as any).mockReturnValue({
            state: { challan: { ...mockChallan, status: 'Unknown' } }
        });
        render(
            <MemoryRouter>
                <ChallanPayment />
            </MemoryRouter>
        );
        expect(screen.getByText('Unknown')).toHaveClass('bg-gray-50');
    });
});
