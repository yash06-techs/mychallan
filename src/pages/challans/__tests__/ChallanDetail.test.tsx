import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import ChallanDetail from '../ChallanDetail';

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

describe('ChallanDetail', () => {
    const mockChallan = {
        id: 'CH123',
        vehicleNumber: 'ABC 123',
        status: 'Pending',
        offense: 'Speeding',
        issueDescription: 'Exceeded speed limit',
        location: 'Main St',
        date: '2024-02-12',
        dueDate: '2024-02-26',
        officerName: 'John Doe',
        badgeNumber: 'BD123',
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('navigates to all-challans if challan is missing', () => {
        (useLocation as any).mockReturnValue({ state: {} });
        render(
            <MemoryRouter>
                <ChallanDetail />
            </MemoryRouter>
        );
        expect(mockNavigate).toHaveBeenCalledWith('/all-challans');
    });

    it('renders challan details correctly when pending', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanDetail />
            </MemoryRouter>
        );
        expect(screen.getByText('CH123')).toBeInTheDocument();
        expect(screen.getByText('Pending')).toBeInTheDocument();
        expect(screen.getByText(/Speeding/i)).toBeInTheDocument();
        expect(screen.getByText(/John Doe/i)).toBeInTheDocument();
        expect(screen.getByText(/Go to Payment/i)).toBeInTheDocument();
    });

    it('renders correctly when already paid', () => {
        (useLocation as any).mockReturnValue({
            state: { challan: { ...mockChallan, status: 'Paid' } }
        });
        render(
            <MemoryRouter>
                <ChallanDetail />
            </MemoryRouter>
        );
        expect(screen.getByText('Paid')).toBeInTheDocument();
        expect(screen.getByText(/already been paid/i)).toBeInTheDocument();
        expect(screen.queryByText(/Go to Payment/i)).not.toBeInTheDocument();
    });

    it('renders correctly when overdue', () => {
        (useLocation as any).mockReturnValue({
            state: { challan: { ...mockChallan, status: 'Overdue' } }
        });
        render(
            <MemoryRouter>
                <ChallanDetail />
            </MemoryRouter>
        );
        expect(screen.getByText('Overdue')).toBeInTheDocument();
        expect(screen.getByText(/Ready to pay\?/i)).toBeInTheDocument();
    });

    it('navigates back to all-challans with state on back clicked', () => {
        (useLocation as any).mockReturnValue({
            state: { challan: mockChallan, vehicleNumber: 'ABC', phoneNumber: '123' }
        });
        render(
            <MemoryRouter>
                <ChallanDetail />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Back/i));
        expect(mockNavigate).toHaveBeenCalledWith('/all-challans', {
            state: { vehicleNumber: 'ABC', phoneNumber: '123' }
        });
    });

    it('navigates to payment page on pay button clicked', () => {
        (useLocation as any).mockReturnValue({ state: { challan: mockChallan } });
        render(
            <MemoryRouter>
                <ChallanDetail />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText(/Go to Payment/i));
        expect(mockNavigate).toHaveBeenCalledWith('/challans/123/pay', expect.any(Object));
    });
});
