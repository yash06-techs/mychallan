import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import RecentChallanCard from '../RecentChallanCard';
import { RecentChallan } from '../../types';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

vi.mock('../../../../components/AppIcon', () => ({
    default: () => <span>Icon</span>,
}));

vi.mock('../../../../components/ui/Button', () => ({
    default: ({ children, onClick }: any) => <button onClick={onClick}>{children}</button>,
}));

vi.mock('../../../../utils/dateFormatter', () => ({
    formatDate: () => '01 Jan 2024',
}));

describe('RecentChallanCard', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        // Freeze time so daysUntilDue calculations are deterministic
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2024-01-01T00:00:00.000Z'));
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('renders without crashing', () => {
        const challan: RecentChallan = {
            id: '1',
            challanNumber: 'CH123456',
            vehicleNumber: 'DL01AB1234',
            violationType: 'Over Speeding',
            amount: 1000,
            status: 'pending',
            issueDate: new Date('2024-01-01'),
            dueDate: new Date('2024-02-01'),
            location: 'Delhi',
        };
        render(
            <MemoryRouter>
                <RecentChallanCard challan={challan} />
            </MemoryRouter>
        );
        expect(document.body).toBeInTheDocument();
    });

    it('shows Pending status and due-in label with plural days', () => {
        const challan: RecentChallan = {
            id: '1',
            challanNumber: 'CH123456',
            vehicleNumber: 'DL01AB1234',
            violationType: 'Over Speeding',
            amount: 1000,
            status: 'pending',
            issueDate: new Date('2024-01-01'),
            dueDate: new Date('2024-01-03'),
            location: 'Delhi',
        };

        render(
            <MemoryRouter>
                <RecentChallanCard challan={challan} />
            </MemoryRouter>
        );

        expect(screen.getByText('Pending')).toBeInTheDocument();
        expect(screen.getByText(/Due in/)).toBeInTheDocument();
        expect(screen.getByText(/days/)).toBeInTheDocument();
    });

    it('shows due-in label with singular day when 1 day remaining', () => {
        const challan: RecentChallan = {
            id: '1',
            challanNumber: 'CH123456',
            vehicleNumber: 'DL01AB1234',
            violationType: 'Over Speeding',
            amount: 1000,
            status: 'pending',
            issueDate: new Date('2024-01-01'),
            dueDate: new Date('2024-01-02'),
            location: 'Delhi',
        };

        render(
            <MemoryRouter>
                <RecentChallanCard challan={challan} />
            </MemoryRouter>
        );

        expect(screen.getByText(/Due in/)).toBeInTheDocument();
        expect(screen.getByText(/day$/)).toBeInTheDocument();
    });

    it('does not show due-in label for paid challan', () => {
        const challan: RecentChallan = {
            id: '1',
            challanNumber: 'CH123456',
            vehicleNumber: 'DL01AB1234',
            violationType: 'Over Speeding',
            amount: 1000,
            status: 'paid',
            issueDate: new Date('2024-01-01'),
            dueDate: new Date('2024-01-03'),
            location: 'Delhi',
        };

        render(
            <MemoryRouter>
                <RecentChallanCard challan={challan} />
            </MemoryRouter>
        );

        expect(screen.getByText('Paid')).toBeInTheDocument();
        expect(screen.queryByText(/Due in/)).not.toBeInTheDocument();
    });

    it('handles dueDate passed as string', () => {
        const challan: RecentChallan = {
            id: '1',
            challanNumber: 'CH123456',
            vehicleNumber: 'DL01AB1234',
            violationType: 'Over Speeding',
            amount: 1000,
            status: 'pending',
            issueDate: new Date('2024-01-01'),
            dueDate: '2024-01-03T00:00:00.000Z' as any,
            location: 'Delhi',
        };

        render(
            <MemoryRouter>
                <RecentChallanCard challan={challan} />
            </MemoryRouter>
        );

        expect(screen.getByText(/Due in/)).toBeInTheDocument();
    });

    it('navigates to challan details when View Details is clicked', () => {
        const challan: RecentChallan = {
            id: '1',
            challanNumber: 'CH123456',
            vehicleNumber: 'DL01AB1234',
            violationType: 'Over Speeding',
            amount: 1000,
            status: 'overdue',
            issueDate: new Date('2024-01-01'),
            dueDate: new Date('2024-01-02'),
            location: 'Delhi',
        };

        render(
            <MemoryRouter>
                <RecentChallanCard challan={challan} />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText('View Details'));
        expect(mockNavigate).toHaveBeenCalledWith('/challan-details', { state: { challan } });
    });
});
